(function () {
  "use strict";

  const STORAGE_KEY = "sip_team_collaboration_v1";
  const ROLES = [
    "Team Lead",
    "Frontend Developer",
    "Backend Developer",
    "UI/UX Designer",
    "AI / Data Engineer",
    "Research & Testing"
  ];
  const TASK_COLUMNS = [
    { status: "To Do", containerId: "colTodo", countId: "countTodo" },
    { status: "In Progress", containerId: "colInProgress", countId: "countInProgress" },
    { status: "Done", containerId: "colDone", countId: "countDone" }
  ];

  // ===== Demo Starter Data =====
  function createDefaultState() {
    return {
      activeTeamId: "team-1",
      teams: [
        {
          id: "team-1",
          name: "Campus SmartBin AI",
          project: "Automated Waste Segregator using Vision",
          category: "AI / ML",
          inviteCode: "SIP-4821",
          members: [
            { id: "m-1", name: "Ananya R", email: "ananya@college.edu", role: "Team Lead" },
            { id: "m-2", name: "Karthik S", email: "karthik@college.edu", role: "AI / Data Engineer" },
            { id: "m-3", name: "Meera K", email: "meera@college.edu", role: "Frontend Developer" }
          ],
          tasks: [
            {
              id: "t-1",
              title: "Train waste classification model on campus dataset",
              assignee: "Karthik S",
              priority: "High",
              due: "2026-01-12",
              status: "In Progress"
            },
            {
              id: "t-2",
              title: "Build live bin fill-level dashboard UI",
              assignee: "Meera K",
              priority: "Medium",
              due: "2026-01-15",
              status: "To Do"
            },
            {
              id: "t-3",
              title: "Finalize hardware camera mounting specs",
              assignee: "Ananya R",
              priority: "Low",
              due: "2026-01-08",
              status: "Done"
            }
          ],
          discussions: [
            {
              id: "d-1",
              author: "Ananya R",
              tag: "Decision",
              body: "We will use TensorFlow Lite on Raspberry Pi 4 for faster edge inference.",
              createdAt: "28 Dec, 10:15 AM"
            },
            {
              id: "d-2",
              author: "Karthik S",
              tag: "Update",
              body: "Validation accuracy reached 91.4% across plastic, paper, and organic classes.",
              createdAt: "28 Dec, 02:40 PM"
            }
          ],
          resources: [
            {
              id: "r-1",
              title: "SmartBin AI GitHub Repository",
              type: "GitHub",
              url: "https://github.com/student-innovation/smartbin-ai",
              addedBy: "Karthik S",
              notes: "Contains training scripts and edge API"
            },
            {
              id: "r-2",
              title: "Dashboard Wireframes",
              type: "Figma",
              url: "https://www.figma.com/community",
              addedBy: "Meera K",
              notes: "Component library & mobile views"
            }
          ]
        },
        {
          id: "team-2",
          name: "EcoTrack Hostel Grid",
          project: "Hostel Solar & Energy Usage Tracker",
          category: "Sustainability",
          inviteCode: "SIP-7394",
          members: [
            { id: "m-4", name: "Vikram P", email: "vikram@college.edu", role: "Team Lead" },
            { id: "m-5", name: "Divya N", email: "divya@college.edu", role: "Backend Developer" }
          ],
          tasks: [
            {
              id: "t-4",
              title: "Design daily kWh ingestion schema",
              assignee: "Divya N",
              priority: "High",
              due: "2026-01-14",
              status: "To Do"
            },
            {
              id: "t-5",
              title: "Prepare project pitch deck for mentor review",
              assignee: "Vikram P",
              priority: "Medium",
              due: "2026-01-11",
              status: "Done"
            }
          ],
          discussions: [
            {
              id: "d-3",
              author: "Vikram P",
              tag: "Blocker",
              body: "Need sample meter CSV logs from the campus electrical office before Friday.",
              createdAt: "27 Dec, 05:20 PM"
            }
          ],
          resources: [
            {
              id: "r-3",
              title: "Architecture & Data Spec",
              type: "Docs",
              url: "https://docs.google.com",
              addedBy: "Divya N",
              notes: "Meter telemetry schema and alert thresholds"
            }
          ]
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return createDefaultState();
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.teams)) {
        return createDefaultState();
      }
      return parsed;
    } catch (err) {
      return createDefaultState();
    }
  }

  let state = loadState();
  let activeTab = "tasks";

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // ===== Generic Helpers =====
  function uid(prefix) {
    return prefix + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
  }

  function generateInviteCode() {
    const existing = new Set(state.teams.map(function (t) { return t.inviteCode; }));
    let code = "";
    do {
      code = "SIP-" + Math.floor(1000 + Math.random() * 9000);
    } while (existing.has(code));
    return code;
  }

  function formatTimestamp() {
    return new Date().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function showMessage(elementId, text, isSuccess) {
    const el = document.getElementById(elementId);
    el.textContent = text;
    el.className = isSuccess ? "message success" : "message";
  }

  function clearMessage(elementId) {
    const el = document.getElementById(elementId);
    el.textContent = "";
    el.className = "message";
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (text !== undefined) {
      el.textContent = text;
    }
    return el;
  }

  function isSafeHttpUrl(rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch (err) {
      return false;
    }
  }

  function getActiveTeam() {
    if (!state.teams.length) {
      return null;
    }
    const found = state.teams.find(function (t) { return t.id === state.activeTeamId; });
    if (found) {
      return found;
    }
    state.activeTeamId = state.teams[0].id;
    saveState();
    return state.teams[0];
  }

  function populateMemberSelect(selectEl, members, includeUnassigned) {
    const previous = selectEl.value;
    selectEl.innerHTML = "";

    if (includeUnassigned) {
      const opt = createEl("option", "", includeUnassigned);
      opt.value = includeUnassigned === "All Members" ? "All" : "Unassigned";
      selectEl.appendChild(opt);
    }

    members.forEach(function (member) {
      const opt = createEl("option", "", member.name);
      opt.value = member.name;
      selectEl.appendChild(opt);
    });

    if (previous && Array.from(selectEl.options).some(function (o) { return o.value === previous; })) {
      selectEl.value = previous;
    }
  }

  // ===== Render Functions =====
  function renderStats() {
    let totalMembers = 0;
    let openTasks = 0;
    let doneTasks = 0;
    let totalResources = 0;

    state.teams.forEach(function (team) {
      totalMembers += team.members.length;
      totalResources += team.resources.length;
      team.tasks.forEach(function (task) {
        if (task.status === "Done") {
          doneTasks += 1;
        } else {
          openTasks += 1;
        }
      });
    });

    document.getElementById("statTeams").textContent = state.teams.length;
    document.getElementById("statMembers").textContent = totalMembers;
    document.getElementById("statOpenTasks").textContent = openTasks;
    document.getElementById("statDoneTasks").textContent = doneTasks;
    document.getElementById("statResources").textContent = totalResources;
  }

  function renderTeamList() {
    const teamList = document.getElementById("teamList");
    const query = document.getElementById("teamSearch").value.trim().toLowerCase();
    teamList.innerHTML = "";

    const filtered = state.teams.filter(function (team) {
      return (
        team.name.toLowerCase().includes(query) ||
        team.project.toLowerCase().includes(query) ||
        team.category.toLowerCase().includes(query)
      );
    });

    if (!filtered.length) {
      teamList.appendChild(createEl("p", "empty-note", "No matching teams found."));
      return;
    }

    filtered.forEach(function (team) {
      const btn = createEl("button", "team-item" + (team.id === state.activeTeamId ? " active" : ""));
      btn.type = "button";

      const titleRow = createEl("div", "team-item-title");
      titleRow.appendChild(createEl("span", "", team.name));
      titleRow.appendChild(createEl("span", "count-pill", team.members.length + "m"));

      const meta = createEl(
        "div",
        "team-item-meta",
        team.project + " • " + team.inviteCode
      );

      btn.appendChild(titleRow);
      btn.appendChild(meta);

      btn.addEventListener("click", function () {
        state.activeTeamId = team.id;
        saveState();
        renderAll();
      });

      teamList.appendChild(btn);
    });
  }

  function renderActiveWorkspace() {
    const team = getActiveTeam();
    const emptyEl = document.getElementById("emptyWorkspace");
    const activeEl = document.getElementById("activeWorkspace");

    if (!team) {
      emptyEl.hidden = false;
      activeEl.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    activeEl.hidden = false;

    document.getElementById("activeTeamName").textContent = team.name;
    document.getElementById("activeProjectName").textContent = team.project;
    document.getElementById("activeCategoryBadge").textContent = team.category;
    document.getElementById("activeInviteCode").textContent = team.inviteCode;

    document.getElementById("tabTaskCount").textContent = team.tasks.length;
    document.getElementById("tabMemberCount").textContent = team.members.length;
    document.getElementById("tabDiscussionCount").textContent = team.discussions.length;
    document.getElementById("tabResourceCount").textContent = team.resources.length;

    // Populate member dropdowns across tabs
    populateMemberSelect(document.getElementById("taskAssignee"), team.members, "Unassigned");
    populateMemberSelect(document.getElementById("taskFilterMember"), team.members, "All Members");
    populateMemberSelect(document.getElementById("postAuthor"), team.members, null);
    populateMemberSelect(document.getElementById("resAddedBy"), team.members, null);

    renderTasks(team);
    renderMembers(team);
    renderDiscussions(team);
    renderResources(team);
  }

  function renderTasks(team) {
    const memberFilter = document.getElementById("taskFilterMember").value;
    const priorityFilter = document.getElementById("taskFilterPriority").value;

    const visibleTasks = team.tasks.filter(function (task) {
      const matchesMember = memberFilter === "All" || task.assignee === memberFilter;
      const matchesPriority = priorityFilter === "All" || task.priority === priorityFilter;
      return matchesMember && matchesPriority;
    });

    TASK_COLUMNS.forEach(function (col, colIndex) {
      const container = document.getElementById(col.containerId);
      container.innerHTML = "";

      const colTasks = visibleTasks.filter(function (t) { return t.status === col.status; });
      document.getElementById(col.countId).textContent = colTasks.length;

      if (!colTasks.length) {
        container.appendChild(createEl("p", "empty-note", "No tasks here."));
        return;
      }

      colTasks.forEach(function (task) {
        const card = createEl("div", "task-card");
        card.appendChild(createEl("div", "task-title", task.title));

        const meta = createEl("div", "task-meta");
        meta.appendChild(createEl("span", "badge priority-" + task.priority, task.priority));
        meta.appendChild(createEl("span", "", "• " + (task.assignee || "Unassigned")));
        if (task.due) {
          meta.appendChild(createEl("span", "", "• Due " + task.due));
        }
        card.appendChild(meta);

        const actions = createEl("div", "task-actions");
        if (colIndex > 0) {
          const prevStatus = TASK_COLUMNS[colIndex - 1].status;
          const backBtn = createEl("button", "btn outline", "← " + prevStatus);
          backBtn.type = "button";
          backBtn.addEventListener("click", function () {
            moveTask(team, task.id, prevStatus);
          });
          actions.appendChild(backBtn);
        }

        if (colIndex < TASK_COLUMNS.length - 1) {
          const nextStatus = TASK_COLUMNS[colIndex + 1].status;
          const nextBtn = createEl("button", "btn green", nextStatus + " →");
          nextBtn.type = "button";
          nextBtn.addEventListener("click", function () {
            moveTask(team, task.id, nextStatus);
          });
          actions.appendChild(nextBtn);
        }

        const delBtn = createEl("button", "btn gray", "Delete");
        delBtn.type = "button";
        delBtn.addEventListener("click", function () {
          team.tasks = team.tasks.filter(function (t) { return t.id !== task.id; });
          saveState();
          renderAll();
        });
        actions.appendChild(delBtn);

        card.appendChild(actions);
        container.appendChild(card);
      });
    });
  }

  function moveTask(team, taskId, newStatus) {
    const target = team.tasks.find(function (t) { return t.id === taskId; });
    if (!target) {
      return;
    }
    target.status = newStatus;
    saveState();
    renderAll();
  }

  function renderMembers(team) {
    const list = document.getElementById("memberList");
    list.innerHTML = "";

    if (!team.members.length) {
      list.appendChild(createEl("p", "empty-note", "No members in this team yet."));
      return;
    }

    team.members.forEach(function (member) {
      const card = createEl("div", "member-card");

      const header = createEl("div", "member-header");
      const initials = member.name
        .split(/\s+/)
        .slice(0, 2)
        .map(function (part) { return part.charAt(0).toUpperCase(); })
        .join("") || "?";

      header.appendChild(createEl("span", "avatar", initials));

      const info = createEl("div");
      info.appendChild(createEl("strong", "", member.name));
      info.appendChild(createEl("div", "member-email", member.email || "No email provided"));
      header.appendChild(info);
      card.appendChild(header);

      const controls = createEl("div", "member-controls");
      const roleSelect = createEl("select");
      roleSelect.setAttribute("aria-label", "Role for " + member.name);

      ROLES.forEach(function (role) {
        const opt = createEl("option", "", role);
        opt.value = role;
        roleSelect.appendChild(opt);
      });
      roleSelect.value = ROLES.includes(member.role) ? member.role : "Team Lead";

      roleSelect.addEventListener("change", function () {
        member.role = roleSelect.value;
        saveState();
        showMessage("memberMsg", "Updated role for " + member.name + ".", true);
      });

      const removeBtn = createEl("button", "btn small red", "Remove");
      removeBtn.type = "button";
      removeBtn.addEventListener("click", function () {
        if (team.members.length <= 1) {
          showMessage("memberMsg", "A team must keep at least one member.", false);
          return;
        }
        team.members = team.members.filter(function (m) { return m.id !== member.id; });
        saveState();
        renderAll();
      });

      controls.appendChild(roleSelect);
      controls.appendChild(removeBtn);
      card.appendChild(controls);

      list.appendChild(card);
    });
  }

  function renderDiscussions(team) {
    const feed = document.getElementById("discussionFeed");
    const filter = document.getElementById("discussionFilter").value;
    feed.innerHTML = "";

    const posts = team.discussions.filter(function (p) {
      return filter === "All" || p.tag === filter;
    });

    if (!posts.length) {
      feed.appendChild(createEl("p", "empty-note", "No discussion posts yet. Start the conversation above!"));
      return;
    }

    posts.forEach(function (post) {
      const card = createEl("div", "post-card tag-" + post.tag);

      const head = createEl("div", "post-head");
      const left = createEl("div");
      left.appendChild(createEl("span", "post-author", post.author));
      left.appendChild(createEl("span", "post-date", " • " + post.createdAt));

      head.appendChild(left);
      head.appendChild(createEl("span", "badge tag-" + post.tag, post.tag));
      card.appendChild(head);

      card.appendChild(createEl("p", "post-body", post.body));

      const delBtn = createEl("button", "btn small gray", "Delete");
      delBtn.type = "button";
      delBtn.addEventListener("click", function () {
        team.discussions = team.discussions.filter(function (d) { return d.id !== post.id; });
        saveState();
        renderAll();
      });
      card.appendChild(delBtn);

      feed.appendChild(card);
    });
  }

  function renderResources(team) {
    const list = document.getElementById("resourceList");
    const filter = document.getElementById("resourceFilter").value;
    list.innerHTML = "";

    const items = team.resources.filter(function (item) {
      return filter === "All" || item.type === filter;
    });

    if (!items.length) {
      list.appendChild(createEl("p", "empty-note", "No shared links or files yet."));
      return;
    }

    items.forEach(function (item) {
      const card = createEl("div", "resource-card");

      const top = createEl("div");
      top.appendChild(createEl("span", "badge resource-type", item.type));
      top.appendChild(createEl("div", "resource-title", item.title));
      if (item.notes) {
        top.appendChild(createEl("p", "resource-note", item.notes));
      }
      top.appendChild(createEl("p", "post-date", "Shared by " + item.addedBy));
      card.appendChild(top);

      const footer = createEl("div", "resource-footer");
      if (isSafeHttpUrl(item.url)) {
        const link = createEl("a", "resource-link", "Open Link ↗");
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        footer.appendChild(link);
      } else {
        footer.appendChild(createEl("span", "post-date", "Invalid URL"));
      }

      const delBtn = createEl("button", "btn small gray", "Remove");
      delBtn.type = "button";
      delBtn.addEventListener("click", function () {
        team.resources = team.resources.filter(function (r) { return r.id !== item.id; });
        saveState();
        renderAll();
      });
      footer.appendChild(delBtn);

      card.appendChild(footer);
      list.appendChild(card);
    });
  }

  function renderAll() {
    renderStats();
    renderTeamList();
    renderActiveWorkspace();
  }

  // ===== Event Listeners =====
  document.getElementById("teamSearch").addEventListener("input", renderTeamList);
  document.getElementById("taskFilterMember").addEventListener("change", function () {
    const team = getActiveTeam();
    if (team) renderTasks(team);
  });
  document.getElementById("taskFilterPriority").addEventListener("change", function () {
    const team = getActiveTeam();
    if (team) renderTasks(team);
  });
  document.getElementById("discussionFilter").addEventListener("change", function () {
    const team = getActiveTeam();
    if (team) renderDiscussions(team);
  });
  document.getElementById("resourceFilter").addEventListener("change", function () {
    const team = getActiveTeam();
    if (team) renderResources(team);
  });

  // Tab switching
  document.querySelectorAll(".tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeTab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach(function (b) {
        const isCurrent = b === btn;
        b.classList.toggle("active", isCurrent);
        b.setAttribute("aria-selected", String(isCurrent));
      });
      document.querySelectorAll(".tab-panel").forEach(function (panel) {
        const isTarget = panel.id === "tab-" + activeTab;
        panel.hidden = !isTarget;
        panel.classList.toggle("active", isTarget);
      });
    });
  });

  // Create Team
  document.getElementById("createTeamForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("teamName").value.trim();
    const project = document.getElementById("teamProject").value.trim();
    const category = document.getElementById("teamCategory").value;
    const creator = document.getElementById("creatorName").value.trim();

    if (!name || !project || !creator) {
      showMessage("createTeamMsg", "Please complete all fields.", false);
      return;
    }

    const newTeam = {
      id: uid("team"),
      name: name,
      project: project,
      category: category,
      inviteCode: generateInviteCode(),
      members: [{ id: uid("m"), name: creator, email: "", role: "Team Lead" }],
      tasks: [],
      discussions: [
        {
          id: uid("d"),
          author: creator,
          tag: "Update",
          body: "Created team workspace for " + project + ".",
          createdAt: formatTimestamp()
        }
      ],
      resources: []
    };

    state.teams.unshift(newTeam);
    state.activeTeamId = newTeam.id;
    saveState();
    event.target.reset();
    showMessage("createTeamMsg", "Team created! Invite code: " + newTeam.inviteCode, true);
    renderAll();
  });

  // Join Team via Invite Code
  document.getElementById("joinTeamForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const code = document.getElementById("joinCode").value.trim().toUpperCase();
    const name = document.getElementById("joinName").value.trim();
    const role = document.getElementById("joinRole").value;

    const target = state.teams.find(function (t) {
      return t.inviteCode.toUpperCase() === code;
    });

    if (!target) {
      showMessage("joinTeamMsg", "No team found with invite code \"" + code + "\".", false);
      return;
    }

    const duplicate = target.members.some(function (m) {
      return m.name.toLowerCase() === name.toLowerCase();
    });

    if (duplicate) {
      showMessage("joinTeamMsg", name + " is already in " + target.name + ".", false);
      return;
    }

    target.members.push({
      id: uid("m"),
      name: name,
      email: "",
      role: role
    });

    target.discussions.unshift({
      id: uid("d"),
      author: name,
      tag: "Update",
      body: "Joined the team as " + role + ".",
      createdAt: formatTimestamp()
    });

    state.activeTeamId = target.id;
    saveState();
    event.target.reset();
    showMessage("joinTeamMsg", "Joined " + target.name + "!", true);
    renderAll();
  });

  // Copy Invite Code
  document.getElementById("copyCodeBtn").addEventListener("click", function () {
    const team = getActiveTeam();
    if (!team) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(team.inviteCode).then(function () {
        const btn = document.getElementById("copyCodeBtn");
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = "Copy Code"; }, 1500);
      });
    }
  });

  // Delete Team
  document.getElementById("deleteTeamBtn").addEventListener("click", function () {
    const team = getActiveTeam();
    if (!team) return;
    state.teams = state.teams.filter(function (t) { return t.id !== team.id; });
    state.activeTeamId = state.teams.length ? state.teams[0].id : null;
    saveState();
    renderAll();
  });

  // Add Task
  document.getElementById("taskForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const team = getActiveTeam();
    if (!team) return;

    const title = document.getElementById("taskTitle").value.trim();
    const assignee = document.getElementById("taskAssignee").value || "Unassigned";
    const priority = document.getElementById("taskPriority").value;
    const due = document.getElementById("taskDue").value;

    if (!title) {
      showMessage("taskMsg", "Please enter a task title.", false);
      return;
    }

    team.tasks.unshift({
      id: uid("t"),
      title: title,
      assignee: assignee,
      priority: priority,
      due: due,
      status: "To Do"
    });

    saveState();
    event.target.reset();
    showMessage("taskMsg", "Task added to To Do column.", true);
    renderAll();
  });

  // Add Member
  document.getElementById("memberForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const team = getActiveTeam();
    if (!team) return;

    const name = document.getElementById("memberName").value.trim();
    const email = document.getElementById("memberEmail").value.trim();
    const role = document.getElementById("memberRole").value;

    if (!name) {
      showMessage("memberMsg", "Please enter a member name.", false);
      return;
    }

    const exists = team.members.some(function (m) {
      return m.name.toLowerCase() === name.toLowerCase();
    });
    if (exists) {
      showMessage("memberMsg", "Member already exists in this team.", false);
      return;
    }

    team.members.push({
      id: uid("m"),
      name: name,
      email: email,
      role: role
    });

    saveState();
    event.target.reset();
    showMessage("memberMsg", name + " added to the team.", true);
    renderAll();
  });

  // Post Discussion Update
  document.getElementById("discussionForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const team = getActiveTeam();
    if (!team) return;

    const author = document.getElementById("postAuthor").value || "Team Member";
    const tag = document.getElementById("postTag").value;
    const body = document.getElementById("postBody").value.trim();

    if (!body) {
      showMessage("discussionMsg", "Please write a message before posting.", false);
      return;
    }

    team.discussions.unshift({
      id: uid("d"),
      author: author,
      tag: tag,
      body: body,
      createdAt: formatTimestamp()
    });

    saveState();
    event.target.reset();
    showMessage("discussionMsg", "Update posted to team feed.", true);
    renderAll();
  });

  // Share Resource
  document.getElementById("resourceForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const team = getActiveTeam();
    if (!team) return;

    const title = document.getElementById("resTitle").value.trim();
    const type = document.getElementById("resType").value;
    const url = document.getElementById("resUrl").value.trim();
    const addedBy = document.getElementById("resAddedBy").value || "Team Member";
    const notes = document.getElementById("resNotes").value.trim();

    if (!title || !isSafeHttpUrl(url)) {
      showMessage("resourceMsg", "Please provide a title and valid http:// or https:// URL.", false);
      return;
    }

    team.resources.unshift({
      id: uid("r"),
      title: title,
      type: type,
      url: url,
      addedBy: addedBy,
      notes: notes
    });

    saveState();
    event.target.reset();
    showMessage("resourceMsg", "Resource link shared with the team.", true);
    renderAll();
  });

  // Reset Demo Data
  document.getElementById("resetDemoBtn").addEventListener("click", function () {
    state = createDefaultState();
    saveState();
    clearMessage("createTeamMsg");
    clearMessage("joinTeamMsg");
    clearMessage("taskMsg");
    clearMessage("memberMsg");
    clearMessage("discussionMsg");
    clearMessage("resourceMsg");
    renderAll();
  });

  // Initial render
  renderAll();
})();
