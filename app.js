(() => {
  'use strict';

  const { tribes, disciplines, transfers } = window.IDEIA_CONTENT;
  const periods = ['before', 'after'];
  const statusClasses = new Map([
    ['n/a', 'not-applicable'],
    ['Distribuído', 'distributed'],
    ['TBD', 'pending'],
  ]);
  const matrix = document.getElementById('responsibility-matrix');

  function addCell(row, tag, className, label = '') {
    const cell = document.createElement(tag);
    cell.className = className;
    cell.textContent = label;
    row.append(cell);
    return cell;
  }

  function addColGroupCell(row, period, className) {
    const cell = addCell(row, 'td', `${period} period-start ${className}`);
    cell.colSpan = tribes.length;
    return cell;
  }

  const tribeHeadings = document.getElementById('tribe-headings');
  for (const period of periods) {
    tribes.forEach(({ code, name }, index) => {
      const start = index === 0 ? ' period-start' : '';
      const cell = addCell(tribeHeadings, 'th', `${period} tribe-heading${start}`, code);
      cell.scope = 'col';
      if (name) {
        const fullName = document.createElement('small');
        fullName.textContent = name;
        cell.append(fullName);
      }
    });
  }

  function addAssignments(row, period, assignments) {
    const status = assignments[0];
    if (statusClasses.has(status)) {
      addColGroupCell(row, period, `status ${statusClasses.get(status)}`).textContent = status;
      return;
    }

    tribes.forEach(({ code }, index) => {
      const start = index === 0 ? ' period-start' : '';
      const cell = addCell(row, 'td', `${period} assignment${start}`);
      if (assignments.includes(code)) {
        const owner = document.createElement('span');
        owner.className = 'owner';
        owner.textContent = 'Responsável';
        cell.append(owner);
      }
    });
  }

  function addAssignmentRow(group, name, before, after, standalone = false) {
    const row = group.insertRow();
    const changed = before.length !== after.length || before.some(owner => !after.includes(owner));
    row.className = standalone ? 'assignment-row standalone' : 'assignment-row';
    const heading = addCell(row, 'th', 'row-label', name);
    heading.scope = 'row';
    if (changed) {
      heading.classList.add('changed');
      const marker = document.createElement('span');
      marker.className = 'sr-only after-only';
      marker.textContent = ' (com mudança)';
      heading.append(marker);
    }
    addAssignments(row, 'before', before);
    addAssignments(row, 'after', after);
  }

  for (const discipline of disciplines) {
    const group = matrix.createTBody();
    if (!discipline.rows) {
      addAssignmentRow(group, discipline.name, discipline.before, discipline.after, true);
      continue;
    }

    const row = group.insertRow();
    row.className = 'group-heading';
    addCell(row, 'th', 'group-label', discipline.name).scope = 'rowgroup';
    for (const period of periods) {
      addColGroupCell(row, period, 'group-fill').setAttribute('aria-hidden', 'true');
    }
    for (const [name, before, after] of discipline.rows) {
      addAssignmentRow(group, name, before, after);
    }
  }

  const transferGrid = document.getElementById('transfers');
  for (const { from, to, people, arrivals } of transfers) {
    const card = document.createElement('article');
    card.className = 'transfer-card';
    const route = document.createElement('h3');
    route.className = 'transfer-route';
    route.append(from);

    const direction = document.createElement('span');
    direction.className = 'sr-only';
    direction.textContent = ' para ';
    const arrow = document.createElement('span');
    arrow.className = 'transfer-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    const destination = document.createElement('span');
    destination.className = 'transfer-destination';
    destination.textContent = to;
    route.append(direction, arrow, destination);

    const names = document.createElement('ul');
    names.className = 'transfer-names';
    names.setAttribute('role', 'list');
    for (const person of people) {
      const name = document.createElement('li');
      name.textContent = person;
      names.append(name);
    }
    if (arrivals) {
      const note = document.createElement('li');
      note.textContent = `+ ${arrivals.count} novas pessoas que iniciam dia ${arrivals.date}`;
      names.append(note);
    }
    card.append(route, names);
    transferGrid.append(card);
  }

  const page = document.querySelector('.page');
  const stageTitle = document.getElementById('stage-title');
  const matrixScroller = document.querySelector('.matrix-scroll');
  const viewButtons = document.querySelectorAll('.view-options button');
  for (const button of viewButtons) {
    button.addEventListener('click', () => {
      if (page.dataset.period === button.dataset.view) return;
      page.dataset.period = button.dataset.view;
      stageTitle.textContent = button.dataset.heading;
      for (const option of viewButtons) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      matrixScroller.scrollLeft = 0;
      window.scrollTo(0, 0);
    });
  }

  document.getElementById('source-button').addEventListener('click', () => {
    document.getElementById('source-dialog').showModal();
  });
  document.getElementById('print-button').addEventListener('click', () => window.print());
})();
