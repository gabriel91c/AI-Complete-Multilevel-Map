(function () {
  const levels = GAME_MAP.levels;
  const levelZeroData = GAME_MAP.levelZero;
  const levelOneData = GAME_MAP.levelOne;
  const levelTwoData = GAME_MAP.levelTwo;
  const levelThreeData = GAME_MAP.levelThree;
  const levelFourData = GAME_MAP.levelFour;
  const levelFiveData = GAME_MAP.levelFive;
  const levelSixData = GAME_MAP.levelSix;
  const levelSixMuseumData = GAME_MAP.levelSixMuseum;
  const levelSixVenuesData = GAME_MAP.levelSixVenues;
  const levelEightData = GAME_MAP.levelEight;
  const levelGlobalData = GAME_MAP.levelGlobalLocal;

  const worldCard = document.getElementById("world-card");
  const worldInfoPanel = document.getElementById("world-info-panel");
  const levelZeroCard = document.getElementById("level-zero-card");
  const levelOneCard = document.getElementById("level-one-card");
  const levelTwoCard = document.getElementById("level-two-card");
  const levelThreeCard = document.getElementById("level-three-card");
  const levelFourCard = document.getElementById("level-four-card");
  const levelFiveCard = document.getElementById("level-five-card");
  const levelSixCard = document.getElementById("level-six-card");
  const levelSixMuseumCard = document.getElementById("level-six-museum-card");
  const levelSixVenuesCard = document.getElementById("level-six-venues-card");
  const levelEightCard = document.getElementById("level-eight-card");
  const levelGlobalCard = document.getElementById("level-global-card");

  const pinsLayer = document.getElementById("pins-layer");
  const playerSprite = document.getElementById("player-sprite");
  const statusPill = document.getElementById("status-pill");
  const prevButton = document.getElementById("prev-level");
  const nextButton = document.getElementById("next-level");
  const resetButton = document.getElementById("reset-route");
  const travelSceneButton = document.getElementById("travel-scene-button");

  const levelZeroShow = document.getElementById("level-zero-show");
  const levelZeroPlayer = document.getElementById("level-zero-player");
  const levelZeroStatus = document.getElementById("level-zero-status");
  const levelZeroExit = document.getElementById("level-zero-exit");

  const levelOnePins = document.getElementById("level-one-pins");
  const levelOneShow = document.getElementById("level-one-show");
  const levelOnePlayer = document.getElementById("level-one-player");
  const levelOneStatus = document.getElementById("level-one-status");
  const levelTwoPins = document.getElementById("level-two-pins");
  const levelTwoShow = document.getElementById("level-two-show");
  const levelTwoExit = document.getElementById("level-two-exit");
  const levelTwoPlayer = document.getElementById("level-two-player");
  const levelTwoStatus = document.getElementById("level-two-status");
  const levelThreePins = document.getElementById("level-three-pins");
  const levelThreeShow = document.getElementById("level-three-show");
  const levelThreePlayer = document.getElementById("level-three-player");
  const levelThreeStatus = document.getElementById("level-three-status");
  const levelFourPins = document.getElementById("level-four-pins");
  const levelFourShow = document.getElementById("level-four-show");
  const levelFourPlayer = document.getElementById("level-four-player");
  const levelFourStatus = document.getElementById("level-four-status");
  const levelFivePins = document.getElementById("level-five-pins");
  const levelFiveShow = document.getElementById("level-five-show");
  const levelFivePlayer = document.getElementById("level-five-player");
  const levelFiveStatus = document.getElementById("level-five-status");
  const levelEightPins = document.getElementById("level-eight-pins");
  const levelEightShow = document.getElementById("level-eight-show");
  const levelEightPlayer = document.getElementById("level-eight-player");
  const levelEightStatus = document.getElementById("level-eight-status");
  const levelGlobalPins = document.getElementById("level-global-pins");
  const levelGlobalShow = document.getElementById("level-global-show");
  const levelGlobalPlayer = document.getElementById("level-global-player");
  const levelGlobalStatus = document.getElementById("level-global-status");
  const levelSixStatus = document.getElementById("level-six-status");
  const levelSixEnterButton = document.getElementById("level-six-enter-button");
  const levelSixPlayer = document.getElementById("level-six-player");
  const levelSixWorldReturn = document.getElementById("level-six-world-return");
  const levelSixMuseumEntry = document.getElementById("level-six-museum-entry");
  const levelSixVenuesEntry = document.getElementById("level-six-venues-entry");
  const levelSixMuseumExitButton = document.getElementById("level-six-museum-exit-button");
  const levelSixMuseumReturn = document.getElementById("level-six-museum-return");
  const levelSixMuseumPins = document.getElementById("level-six-museum-pins");
  const levelSixMuseumPlayer = document.getElementById("level-six-museum-player");
  const levelSixMuseumStatus = document.getElementById("level-six-museum-status");
  const levelSixVenuesExitButton = document.getElementById("level-six-venues-exit-button");
  const levelSixVenuesBack = document.getElementById("level-six-venues-back");
  const levelSixVenuesPins = document.getElementById("level-six-venues-pins");
  const levelSixVenuesPlayer = document.getElementById("level-six-venues-player");
  const levelSixVenuesStatus = document.getElementById("level-six-venues-status");

  const lessonModal = document.getElementById("lesson-modal");
  const lessonModalBody = document.getElementById("lesson-modal-body");
  const closeLessonModal = document.getElementById("close-lesson-modal");
  const tutorialReopen = document.getElementById("tutorial-reopen");

  const currentLevelNumber = document.getElementById("current-level-number");
  const totalLevels = document.getElementById("total-levels");
  const completedLevels = document.getElementById("completed-levels");

  const levelTitle = document.getElementById("level-title");
  const levelSubtitle = document.getElementById("level-subtitle");
  const levelDescription = document.getElementById("level-description");
  const levelTopic = document.getElementById("level-topic");
  const levelState = document.getElementById("level-state");
  const levelOrder = document.getElementById("level-order");
  const levelPoints = document.getElementById("level-points");
  const levelList = document.getElementById("level-list");
  const LEVEL_REACHED_IMAGE = "assets/NewLevel.png";

  const LEVEL_ZERO_MODAL = {
    title: "Why AI belongs to Computer Science",
    media: {
      kind: "image",
      src: "assets/belongs-cs.png",
      alt: "Computer Science roadmap illustration"
    },
    bodyIntro: [
      "AI is part of Computer Science because it is created through computational thinking. It does not appear by magic - it needs a computer system that can process information, find patterns, and make decisions.",
      "AI systems receive data, analyze it, and use mathematical models to produce an answer or an action."
    ],
    process: ["Input", "Processing", "Learning", "Decision", "Output"],
    bullets: [
      "Computers can store and process large amounts of information.",
      "AI uses this information to identify patterns.",
      "These patterns help the system make predictions or decisions.",
      "The system can improve over time when it receives more data."
    ],
    quote: [
      "Computer Science gives machines the ability to process information.",
      "Artificial Intelligence gives machines the ability to use that information in a smart way."
    ]
  };

  const LEVEL_INTROS = {
    "level-zero": {
      label: "Level 0",
      title: "Where AI comes from",
      theme: "Where AI comes from and which branch it grows from.",
      description:
        "This level explains that AI comes from Computer Science and grows from computational thinking, information processing, pattern recognition, and machine-based decision making."
    },
    "level-one": {
      label: "Level 1",
      title: "Main AI Subfields",
      theme: "The main subfields that make up Artificial Intelligence.",
      description:
        "This level introduces the major branches of AI, including Machine Learning, Deep Learning, NLP, Computer Vision, Robotics, Search, Knowledge Representation, Generative AI, and AI Ethics."
    },
    "level-two": {
      label: "Level 2",
      title: "Theory and what AI is built from",
      theme: "The theory and core ideas from which AI is formed.",
      description:
        "This level focuses on the theoretical foundation of AI: logic and reasoning, probability and statistics, algorithms and complexity, decision theory, learning theory, and the core mathematical structure behind intelligent systems."
    },
    "level-three": {
      label: "Level 3",
      title: "Experiment and how we test AI systems",
      theme: "How AI systems are tested, evaluated, and compared.",
      description:
        "This level explains the experimental side of AI, including datasets and benchmarks, train/test split, simulations, model comparison, evaluation metrics, and error analysis."
    },
    "level-four": {
      label: "Level 4",
      title: "Design and how we build useful systems",
      theme: "How AI is designed to become useful in real systems.",
      description:
        "This level shows how AI is turned into practical products and systems, such as assistants, recommendation systems, medical tools, autonomous agents, robot control systems, and human-centered AI experiences."
    },
    "level-five": {
      label: "Level 5",
      title: "Connections with Other Areas of Computer Science",
      theme: "How AI connects with many other Computer Science fields.",
      description:
        "This level explores the links between AI and algorithms, software engineering, HCI, data science, databases, cloud systems, cybersecurity, and the theory of computation."
    },
    "level-six": {
      label: "Level 6",
      title: "People and Venues",
      theme: "The people, places, conferences, and books that shaped AI.",
      description:
        "This level is about important AI researchers, museum-style history, conferences, journals, and learning venues that help define how the field developed and how knowledge is shared."
    },
    "level-eight": {
      label: "Level 7",
      title: "Important Problems and Open Problems",
      theme: "The key tasks AI tries to solve and the open problems it still faces.",
      description:
        "This level covers important AI problems like classification, prediction, language understanding, image recognition, planning, and recommendation, as well as open problems such as explainability, AGI, safety, bias, hallucinations, and privacy."
    },
    "level-global": {
      label: "Level 8",
      title: "Global and Local UVT Dimension",
      theme: "The global AI ecosystem and its local UVT connection.",
      description:
        "This level connects global AI research, organizations, and applications with the local UVT dimension through courses, projects, research directions, and the technology ecosystem around Timisoara."
    }
  };

  const state = {
    view: "world",
    currentIndex: 0,
    selectedIndex: 0,
    moving: false,
    direction: "right",
    animationFrame: 0,
    spriteFrame: 0,
    spriteClock: 0,
    player: {
      x: levels[0].x,
      y: levels[0].y
    },
    activeSublevel: null,
    modalOpen: false,
    welcomeTutorialOpen: false,
    introDropPlayed: false,
    introDrop: {
      active: false,
      frame: 0,
      clock: 0,
      animationFrame: 0
    },
    levelZero: {
      moving: false,
      ready: false,
      direction: "right",
      animationFrame: 0,
      spriteFrame: 0,
      spriteClock: 0,
      player: {
        x: levelZeroData.start.x,
        y: levelZeroData.start.y
      }
    },
    levelOne: {
      moving: false,
      ready: false,
      currentFlagIndex: -1,
      direction: "left",
      animationFrame: 0,
      spriteFrame: 0,
      spriteClock: 0,
      player: {
        x: levelOneData.start.x,
        y: levelOneData.start.y
      }
    },
    levelTwo: {
      moving: false,
      ready: false,
      currentFlagIndex: -1,
      direction: "right",
      animationFrame: 0,
      spriteFrame: 0,
      spriteClock: 0,
      player: {
        x: levelTwoData.start.x,
        y: levelTwoData.start.y
      }
    },
    levelThree: {
      moving: false,
      ready: false,
      currentFlagIndex: -1,
      direction: "right",
      animationFrame: 0,
      spriteFrame: 0,
      spriteClock: 0,
      player: {
        x: levelThreeData.start.x,
        y: levelThreeData.start.y
      }
    },
    levelFour: {
      moving: false,
      ready: false,
      currentFlagIndex: -1,
      direction: "right",
      animationFrame: 0,
      spriteFrame: 0,
      spriteClock: 0,
      player: {
        x: levelFourData.start.x,
        y: levelFourData.start.y
      }
    },
    levelFive: {
      moving: false,
      ready: false,
      currentFlagIndex: -1,
      direction: "right",
      animationFrame: 0,
      spriteFrame: 0,
      spriteClock: 0,
      player: {
        x: levelFiveData.start.x,
        y: levelFiveData.start.y
      }
    },
    levelEight: {
      moving: false,
      ready: false,
      currentFlagIndex: -1,
      direction: "right",
      animationFrame: 0,
      spriteFrame: 0,
      spriteClock: 0,
      player: {
        x: levelEightData.start.x,
        y: levelEightData.start.y
      }
    },
    levelGlobal: {
      moving: false,
      ready: false,
      currentFlagIndex: -1,
      direction: "right",
      animationFrame: 0,
      spriteFrame: 0,
      spriteClock: 0,
      player: {
        x: levelGlobalData.start.x,
        y: levelGlobalData.start.y
      }
    },
    levelSix: {
      mode: "hub",
      moving: false,
      ready: false,
      currentTarget: null,
      direction: "right",
      animationFrame: 0,
      spriteFrame: 0,
      spriteClock: 0,
      player: {
        x: levelSixData.start.x,
        y: levelSixData.start.y
      }
    },
    levelSixMuseum: {
      moving: false,
      currentFigureIndex: -1,
      currentTarget: null,
      direction: "right",
      animationFrame: 0,
      spriteFrame: 0,
      spriteClock: 0,
      player: {
        x: levelSixMuseumData.start.x,
        y: levelSixMuseumData.start.y
      }
    },
    levelSixVenues: {
      moving: false,
      currentItemIndex: -1,
      currentTarget: null,
      direction: "right",
      animationFrame: 0,
      spriteFrame: 0,
      spriteClock: 0,
      player: {
        x: levelSixVenuesData.start.x,
        y: levelSixVenuesData.start.y
      }
    }
  };

  const worldPins = [];
  const listButtons = [];
  const levelOneButtons = [];
  const levelTwoButtons = [];
  const levelThreeButtons = [];
  const levelFourButtons = [];
  const levelFiveButtons = [];
  const levelEightButtons = [];
  const levelGlobalButtons = [];
  const levelSixMuseumButtons = [];
  const levelSixVenuesButtons = [];

  function escapeHtml(value) {
    return value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }

  function toPercentX(x) {
    return `${(x / GAME_MAP.width) * 100}%`;
  }

  function toPercentY(y) {
    return `${(y / GAME_MAP.height) * 100}%`;
  }

  function toScenePercentX(x, width) {
    return `${(x / width) * 100}%`;
  }

  function toScenePercentY(y, height) {
    return `${(y / height) * 100}%`;
  }

  function positionLevelSixHubElements() {
    levelSixMuseumEntry.style.left = toScenePercentX(levelSixData.museumPortal.x, levelSixData.width);
    levelSixMuseumEntry.style.top = toScenePercentY(levelSixData.museumPortal.y, levelSixData.height);
    levelSixVenuesEntry.style.left = toScenePercentX(levelSixData.venuesGuide.x, levelSixData.width);
    levelSixVenuesEntry.style.top = toScenePercentY(levelSixData.venuesGuide.y, levelSixData.height);
    levelSixWorldReturn.style.left = toScenePercentX(levelSixData.worldReturn.x, levelSixData.width);
    levelSixWorldReturn.style.top = toScenePercentY(levelSixData.worldReturn.y, levelSixData.height);
    levelSixMuseumReturn.style.left = toScenePercentX(levelSixMuseumData.exit.x, levelSixMuseumData.width);
    levelSixMuseumReturn.style.top = toScenePercentY(levelSixMuseumData.exit.y, levelSixMuseumData.height);
    levelSixVenuesBack.style.left = toScenePercentX(levelSixVenuesData.exit.x, levelSixVenuesData.width);
    levelSixVenuesBack.style.top = toScenePercentY(levelSixVenuesData.exit.y, levelSixVenuesData.height);
  }

  function setSpriteFor(target, moving, direction, frameIndex) {
    if (!moving) {
      target.src = GAME_MAP.assets.standby;
      return;
    }

    const frames = direction === "right" ? GAME_MAP.assets.walkRight : GAME_MAP.assets.walkLeft;
    target.src = frames[frameIndex % frames.length];
  }

  function placeWorldPlayer() {
    playerSprite.style.left = toPercentX(state.player.x);
    playerSprite.style.top = toPercentY(state.player.y);
    if (state.introDrop.active) {
      const frames = GAME_MAP.assets.fall || [GAME_MAP.assets.standby];
      playerSprite.src = frames[state.introDrop.frame % frames.length];
      return;
    }
    setSpriteFor(playerSprite, state.moving, state.direction, state.spriteFrame);
  }

  function placeLevelZeroPlayer() {
    levelZeroPlayer.style.left = toScenePercentX(state.levelZero.player.x, levelZeroData.width);
    levelZeroPlayer.style.top = toScenePercentY(state.levelZero.player.y, levelZeroData.height);
    setSpriteFor(
      levelZeroPlayer,
      state.levelZero.moving,
      state.levelZero.direction,
      state.levelZero.spriteFrame
    );
  }

  function placeLevelOnePlayer() {
    levelOnePlayer.style.left = toScenePercentX(state.levelOne.player.x, levelOneData.width);
    levelOnePlayer.style.top = toScenePercentY(state.levelOne.player.y, levelOneData.height);
    setSpriteFor(
      levelOnePlayer,
      state.levelOne.moving,
      state.levelOne.direction,
      state.levelOne.spriteFrame
    );
  }

  function placeLevelTwoPlayer() {
    levelTwoPlayer.style.left = toScenePercentX(state.levelTwo.player.x, levelTwoData.width);
    levelTwoPlayer.style.top = toScenePercentY(state.levelTwo.player.y, levelTwoData.height);
    setSpriteFor(
      levelTwoPlayer,
      state.levelTwo.moving,
      state.levelTwo.direction,
      state.levelTwo.spriteFrame
    );
  }

  function placeLevelThreePlayer() {
    levelThreePlayer.style.left = toScenePercentX(state.levelThree.player.x, levelThreeData.width);
    levelThreePlayer.style.top = toScenePercentY(state.levelThree.player.y, levelThreeData.height);
    setSpriteFor(
      levelThreePlayer,
      state.levelThree.moving,
      state.levelThree.direction,
      state.levelThree.spriteFrame
    );
  }

  function placeLevelFourPlayer() {
    levelFourPlayer.style.left = toScenePercentX(state.levelFour.player.x, levelFourData.width);
    levelFourPlayer.style.top = toScenePercentY(state.levelFour.player.y, levelFourData.height);
    setSpriteFor(
      levelFourPlayer,
      state.levelFour.moving,
      state.levelFour.direction,
      state.levelFour.spriteFrame
    );
  }

  function placeLevelFivePlayer() {
    levelFivePlayer.style.left = toScenePercentX(state.levelFive.player.x, levelFiveData.width);
    levelFivePlayer.style.top = toScenePercentY(state.levelFive.player.y, levelFiveData.height);
    setSpriteFor(
      levelFivePlayer,
      state.levelFive.moving,
      state.levelFive.direction,
      state.levelFive.spriteFrame
    );
  }

  function placeLevelEightPlayer() {
    levelEightPlayer.style.left = toScenePercentX(state.levelEight.player.x, levelEightData.width);
    levelEightPlayer.style.top = toScenePercentY(state.levelEight.player.y, levelEightData.height);
    setSpriteFor(
      levelEightPlayer,
      state.levelEight.moving,
      state.levelEight.direction,
      state.levelEight.spriteFrame
    );
  }

  function placeLevelGlobalPlayer() {
    levelGlobalPlayer.style.left = toScenePercentX(state.levelGlobal.player.x, levelGlobalData.width);
    levelGlobalPlayer.style.top = toScenePercentY(state.levelGlobal.player.y, levelGlobalData.height);
    setSpriteFor(
      levelGlobalPlayer,
      state.levelGlobal.moving,
      state.levelGlobal.direction,
      state.levelGlobal.spriteFrame
    );
  }

  function placeLevelSixMuseumPlayer() {
    levelSixMuseumPlayer.style.left = toScenePercentX(
      state.levelSixMuseum.player.x,
      levelSixMuseumData.width
    );
    levelSixMuseumPlayer.style.top = toScenePercentY(
      state.levelSixMuseum.player.y,
      levelSixMuseumData.height
    );
    setSpriteFor(
      levelSixMuseumPlayer,
      state.levelSixMuseum.moving,
      state.levelSixMuseum.direction,
      state.levelSixMuseum.spriteFrame
    );
  }

  function placeLevelSixPlayer() {
    levelSixPlayer.style.left = toScenePercentX(state.levelSix.player.x, levelSixData.width);
    levelSixPlayer.style.top = toScenePercentY(state.levelSix.player.y, levelSixData.height);
    setSpriteFor(
      levelSixPlayer,
      state.levelSix.moving,
      state.levelSix.direction,
      state.levelSix.spriteFrame
    );
  }

  function placeLevelSixVenuesPlayer() {
    levelSixVenuesPlayer.style.left = toScenePercentX(
      state.levelSixVenues.player.x,
      levelSixVenuesData.width
    );
    levelSixVenuesPlayer.style.top = toScenePercentY(
      state.levelSixVenues.player.y,
      levelSixVenuesData.height
    );
    setSpriteFor(
      levelSixVenuesPlayer,
      state.levelSixVenues.moving,
      state.levelSixVenues.direction,
      state.levelSixVenues.spriteFrame
    );
  }

  function getWorldStateLabel(index) {
    if (index < state.currentIndex) {
      return "Completed";
    }

    if (index === state.currentIndex) {
      return state.moving ? "Moving" : "Current";
    }

    return "Next";
  }

  function updateStats() {
    currentLevelNumber.textContent = String(levels[state.currentIndex].order);
    totalLevels.textContent = String(levels.length);
    completedLevels.textContent = String(state.currentIndex);
  }

  function getTravelConfig() {
    if (state.currentIndex === 0 && state.selectedIndex === 0) {
      return { label: "Travel", target: "level-zero" };
    }

    if (state.currentIndex === 1 && state.selectedIndex === 1) {
      return { label: "Travel", target: "level-one" };
    }

    if (state.currentIndex === 2 && state.selectedIndex === 2) {
      return { label: "Travel", target: "level-two" };
    }

    if (state.currentIndex === 3 && state.selectedIndex === 3) {
      return { label: "Travel", target: "level-three" };
    }

    if (state.currentIndex === 4 && state.selectedIndex === 4) {
      return { label: "Travel", target: "level-four" };
    }

    if (state.currentIndex === 5 && state.selectedIndex === 5) {
      return { label: "Travel", target: "level-five" };
    }

    if (state.currentIndex === 6 && state.selectedIndex === 6) {
      return { label: "Travel", target: "level-six" };
    }

    if (state.currentIndex === 7 && state.selectedIndex === 7) {
      return { label: "Travel", target: "level-eight" };
    }

    if (state.currentIndex === 8 && state.selectedIndex === 8) {
      return { label: "Travel", target: "level-global" };
    }

    return null;
  }

  function updateWorldButtons() {
    const locked = state.view !== "world";

    prevButton.disabled = locked || state.moving || state.currentIndex === 0;
    nextButton.disabled = locked || state.moving || state.currentIndex === levels.length - 1;
    resetButton.disabled = locked || state.moving || state.currentIndex === 0;

    const travelConfig = !locked && !state.moving ? getTravelConfig() : null;
    travelSceneButton.classList.toggle("is-hidden", !travelConfig);

    if (travelConfig) {
      travelSceneButton.textContent = travelConfig.label;
      travelSceneButton.dataset.target = travelConfig.target;
      travelSceneButton.disabled = false;
    }
  }

  function renderWorldPins() {
    levels.forEach((level, index) => {
      const pin = worldPins[index];
      const listButton = listButtons[index];
      const stateLabel = getWorldStateLabel(index);

      pin.classList.toggle("is-current", index === state.currentIndex);
      pin.classList.toggle("is-selected", index === state.selectedIndex);
      pin.classList.toggle("is-complete", index < state.currentIndex);
      pin.classList.toggle("is-upcoming", index > state.currentIndex);
      pin.querySelector(".pin-state").textContent = stateLabel;

      listButton.classList.toggle("is-current", index === state.currentIndex);
      listButton.classList.toggle("is-selected", index === state.selectedIndex);
      listButton.classList.toggle("is-complete", index < state.currentIndex);
      listButton.querySelector(".list-state").textContent = stateLabel;
    });
  }

  function updateWorldDetails() {
    const level = levels[state.selectedIndex];

    levelTitle.textContent = `Level ${level.order}: ${level.title}`;
    levelSubtitle.textContent = level.subtitle;
    levelDescription.textContent = level.description;
    levelTopic.textContent = level.topic;
    levelState.textContent = getWorldStateLabel(state.selectedIndex);
    levelOrder.textContent = `${level.order} / ${levels[levels.length - 1].order}`;

    if (state.moving) {
      statusPill.textContent = `Character is moving to level ${levels[state.selectedIndex].order}`;
    } else {
      statusPill.textContent = `Idle at level ${levels[state.currentIndex].order}`;
    }

    levelPoints.innerHTML = "";
    level.points.forEach((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      levelPoints.appendChild(item);
    });
  }

  function renderLevelOnePins() {
    levelOneData.flags.forEach((flag, index) => {
      const button = levelOneButtons[index];
      const isCurrent = state.levelOne.currentFlagIndex === index;
      const isDone = state.levelOne.currentFlagIndex > index;
      const isNext = state.levelOne.currentFlagIndex + 1 === index;

      button.classList.toggle("is-current", isCurrent);
      button.classList.toggle("is-complete", isDone);
      button.classList.toggle("is-next", isNext);
      button.querySelector(".pin-state").textContent = isCurrent
        ? "Current"
        : isDone
          ? "Visited"
          : isNext
            ? "Next"
            : `Flag ${flag.order}`;
    });
  }

  function renderLevelTwoPins() {
    levelTwoData.flags.forEach((flag, index) => {
      const button = levelTwoButtons[index];
      const isCurrent = state.levelTwo.currentFlagIndex === index;
      const isDone = state.levelTwo.currentFlagIndex > index;
      const isNext = state.levelTwo.currentFlagIndex + 1 === index;

      button.classList.toggle("is-current", isCurrent);
      button.classList.toggle("is-complete", isDone);
      button.classList.toggle("is-next", isNext);
      button.querySelector(".pin-state").textContent = isCurrent
        ? "Current"
        : isDone
          ? "Visited"
          : isNext
            ? "Next"
            : `Flag ${flag.order}`;
    });
  }

  function renderLevelThreePins() {
    levelThreeData.flags.forEach((flag, index) => {
      const button = levelThreeButtons[index];
      const isCurrent = state.levelThree.currentFlagIndex === index;
      const isDone = state.levelThree.currentFlagIndex > index;
      const isNext = state.levelThree.currentFlagIndex + 1 === index;

      button.classList.toggle("is-current", isCurrent);
      button.classList.toggle("is-complete", isDone);
      button.classList.toggle("is-next", isNext);
      button.querySelector(".pin-state").textContent = isCurrent
        ? "Current"
        : isDone
          ? "Visited"
          : isNext
            ? "Next"
            : `Flag ${flag.order}`;
    });
  }

  function renderLevelFourPins() {
    levelFourData.flags.forEach((flag, index) => {
      const button = levelFourButtons[index];
      const isCurrent = state.levelFour.currentFlagIndex === index;
      const isDone = state.levelFour.currentFlagIndex > index;
      const isNext = state.levelFour.currentFlagIndex + 1 === index;

      button.classList.toggle("is-current", isCurrent);
      button.classList.toggle("is-complete", isDone);
      button.classList.toggle("is-next", isNext);
      button.querySelector(".pin-state").textContent = isCurrent
        ? "Current"
        : isDone
          ? "Visited"
          : isNext
            ? "Next"
            : `Flag ${flag.order}`;
    });
  }

  function renderLevelFivePins() {
    levelFiveData.flags.forEach((flag, index) => {
      const button = levelFiveButtons[index];
      const isCurrent = state.levelFive.currentFlagIndex === index;
      const isDone = state.levelFive.currentFlagIndex > index;
      const isNext = state.levelFive.currentFlagIndex + 1 === index;

      button.classList.toggle("is-current", isCurrent);
      button.classList.toggle("is-complete", isDone);
      button.classList.toggle("is-next", isNext);
      button.querySelector(".pin-state").textContent = isCurrent
        ? "Current"
        : isDone
          ? "Visited"
          : isNext
            ? "Next"
            : `Flag ${flag.order}`;
    });
  }

  function renderLevelEightPins() {
    levelEightData.flags.forEach((flag, index) => {
      const button = levelEightButtons[index];
      const isCurrent = state.levelEight.currentFlagIndex === index;
      const isDone = state.levelEight.currentFlagIndex > index;
      const isNext = state.levelEight.currentFlagIndex + 1 === index;

      button.classList.toggle("is-current", isCurrent);
      button.classList.toggle("is-complete", isDone);
      button.classList.toggle("is-next", isNext);
      button.querySelector(".pin-state").textContent = isCurrent
        ? "Current"
        : isDone
          ? "Visited"
          : isNext
            ? "Next"
            : `Flag ${flag.order}`;
    });
  }

  function renderLevelGlobalPins() {
    levelGlobalData.flags.forEach((flag, index) => {
      const button = levelGlobalButtons[index];
      const isCurrent = state.levelGlobal.currentFlagIndex === index;
      const isDone = state.levelGlobal.currentFlagIndex > index;
      const isNext = state.levelGlobal.currentFlagIndex + 1 === index;

      button.classList.toggle("is-current", isCurrent);
      button.classList.toggle("is-complete", isDone);
      button.classList.toggle("is-next", isNext);
      button.querySelector(".pin-state").textContent = isCurrent
        ? "Current"
        : isDone
          ? "Visited"
          : isNext
            ? "Next"
            : `Flag ${flag.order}`;
    });
  }

  function renderLevelSixMuseumPins() {
    levelSixMuseumData.figures.forEach((figure, index) => {
      const button = levelSixMuseumButtons[index];
      const isCurrent = state.levelSixMuseum.currentFigureIndex === index;
      const isDone = state.levelSixMuseum.currentFigureIndex > index;

      button.classList.toggle("is-current", isCurrent);
      button.classList.toggle("is-complete", isDone);
    });
  }

  function renderLevelSixVenuesPins() {
    levelSixVenuesData.items.forEach((item, index) => {
      const button = levelSixVenuesButtons[index];
      const isCurrent = state.levelSixVenues.currentItemIndex === index;
      const isDone = state.levelSixVenues.currentItemIndex > index;

      button.classList.toggle("is-current", isCurrent);
      button.classList.toggle("is-complete", isDone);
      button.querySelector(".pin-state").textContent = isCurrent
        ? "Open"
        : isDone
          ? "Visited"
          : item.kind === "book"
            ? `Book ${item.order}`
            : `Video ${item.order - 5}`;
    });
  }

  function updateViewVisibility() {
    const showWorld = state.view === "world";
    const showLevelZero = state.view === "level-zero";
    const showLevelOne = state.view === "level-one";
    const showLevelTwo = state.view === "level-two";
    const showLevelThree = state.view === "level-three";
    const showLevelFour = state.view === "level-four";
    const showLevelFive = state.view === "level-five";
    const showLevelEight = state.view === "level-eight";
    const showLevelGlobal = state.view === "level-global";
    const showLevelSix = state.view === "level-six";
    const showLevelSixMuseum = state.view === "level-six-museum";
    const showLevelSixVenues = state.view === "level-six-venues";

    worldCard.classList.toggle("is-hidden", !showWorld);
    worldInfoPanel.classList.toggle("is-hidden", !showWorld);
    levelZeroCard.classList.toggle("is-hidden", !showLevelZero);
    levelOneCard.classList.toggle("is-hidden", !showLevelOne);
    levelTwoCard.classList.toggle("is-hidden", !showLevelTwo);
    levelThreeCard.classList.toggle("is-hidden", !showLevelThree);
    levelFourCard.classList.toggle("is-hidden", !showLevelFour);
    levelFiveCard.classList.toggle("is-hidden", !showLevelFive);
    levelEightCard.classList.toggle("is-hidden", !showLevelEight);
    levelGlobalCard.classList.toggle("is-hidden", !showLevelGlobal);
    levelSixCard.classList.toggle("is-hidden", !showLevelSix);
    levelSixMuseumCard.classList.toggle("is-hidden", !showLevelSixMuseum);
    levelSixVenuesCard.classList.toggle("is-hidden", !showLevelSixVenues);
    lessonModal.classList.toggle("is-hidden", !state.modalOpen);
  }

  function updateSublevelState() {
    if (state.view === "level-zero") {
      levelZeroShow.classList.toggle("is-hidden", !state.levelZero.ready || state.levelZero.moving);
      levelZeroShow.disabled = !state.levelZero.ready || state.levelZero.moving;
      levelZeroExit.disabled = state.levelZero.moving;

      if (state.levelZero.moving) {
        levelZeroStatus.textContent = "The character is walking along the left path toward Flag 0";
      } else if (state.levelZero.ready) {
        levelZeroStatus.textContent = "You reached Flag 0. Press Show to open the popup.";
      } else {
        levelZeroStatus.textContent = "Preparing Level 0";
      }
    }

    if (state.view === "level-one") {
      const canShow =
        !state.levelOne.moving &&
        state.levelOne.ready &&
        state.levelOne.currentFlagIndex >= 0 &&
        state.levelOne.currentFlagIndex < levelOneData.flags.length;

      levelOneShow.classList.toggle("is-hidden", !canShow);
      levelOneShow.disabled = !canShow;

      if (state.levelOne.moving) {
        levelOneStatus.textContent = "The character is moving toward the next flag";
      } else if (state.levelOne.currentFlagIndex === levelOneData.flags.length - 1) {
        levelOneStatus.textContent = "Flag 8 is complete. Flag 9 takes you back to the map.";
      } else if (state.levelOne.currentFlagIndex >= 0) {
        const nextOrder = Math.min(
          levelOneData.flags.length,
          state.levelOne.currentFlagIndex + 2
        );
        levelOneStatus.textContent = `Flag ${state.levelOne.currentFlagIndex + 1} is ready. Next is Flag ${nextOrder}.`;
      } else {
        levelOneStatus.textContent = "Travel to Flag 1 in progress";
      }
    }

    if (state.view === "level-two") {
      const canShow =
        !state.levelTwo.moving &&
        state.levelTwo.ready &&
        state.levelTwo.currentFlagIndex >= 0 &&
        state.levelTwo.currentFlagIndex < levelTwoData.flags.length - 1;
      const atEnd = state.levelTwo.currentFlagIndex === levelTwoData.flags.length - 1;

      levelTwoShow.classList.toggle("is-hidden", !canShow);
      levelTwoShow.disabled = !canShow;
      levelTwoExit.classList.add("is-hidden");
      levelTwoExit.disabled = true;

      if (state.levelTwo.moving) {
        levelTwoStatus.textContent = "The character is moving toward the next theory concept";
      } else if (atEnd) {
        levelTwoStatus.textContent = "Teleporting back to the world map";
      } else if (state.levelTwo.currentFlagIndex >= 0) {
        const nextOrder = Math.min(
          levelTwoData.flags.length,
          state.levelTwo.currentFlagIndex + 2
        );
        levelTwoStatus.textContent = `Flag ${state.levelTwo.currentFlagIndex + 1} is ready. Next is Flag ${nextOrder}.`;
      } else {
        levelTwoStatus.textContent = "Travel to Flag 1 in progress";
      }
    }

    if (state.view === "level-three") {
      const canShow =
        !state.levelThree.moving &&
        state.levelThree.ready &&
        state.levelThree.currentFlagIndex >= 0 &&
        state.levelThree.currentFlagIndex < levelThreeData.flags.length;

      levelThreeShow.classList.toggle("is-hidden", !canShow);
      levelThreeShow.disabled = !canShow;

      if (state.levelThree.moving) {
        levelThreeStatus.textContent = "The character is moving toward the next experiment";
      } else if (state.levelThree.currentFlagIndex === levelThreeData.flags.length - 1) {
        levelThreeStatus.textContent = "Flag 6 is complete. Flag 7 takes you back to the map.";
      } else if (state.levelThree.currentFlagIndex >= 0) {
        const nextOrder = Math.min(
          levelThreeData.flags.length,
          state.levelThree.currentFlagIndex + 2
        );
        levelThreeStatus.textContent = `Flag ${state.levelThree.currentFlagIndex + 1} is ready. Next is Flag ${nextOrder}.`;
      } else {
        levelThreeStatus.textContent = "Travel to Flag 1 in progress";
      }
    }

    if (state.view === "level-four") {
      const canShow =
        !state.levelFour.moving &&
        state.levelFour.ready &&
        state.levelFour.currentFlagIndex >= 0 &&
        state.levelFour.currentFlagIndex < levelFourData.flags.length;

      levelFourShow.classList.toggle("is-hidden", !canShow);
      levelFourShow.disabled = !canShow;

      if (state.levelFour.moving) {
        levelFourStatus.textContent = "The character is moving toward the next design concept";
      } else if (state.levelFour.currentFlagIndex === levelFourData.flags.length - 1) {
        levelFourStatus.textContent = "Flag 7 is complete. Flag 8 takes you back to the map.";
      } else if (state.levelFour.currentFlagIndex >= 0) {
        const nextOrder = Math.min(
          levelFourData.flags.length,
          state.levelFour.currentFlagIndex + 2
        );
        levelFourStatus.textContent = `Flag ${state.levelFour.currentFlagIndex + 1} is ready. Next is Flag ${nextOrder}.`;
      } else {
        levelFourStatus.textContent = "Travel to Flag 1 in progress";
      }
    }

    if (state.view === "level-five") {
      const canShow =
        !state.levelFive.moving &&
        state.levelFive.ready &&
        state.levelFive.currentFlagIndex >= 0 &&
        state.levelFive.currentFlagIndex < levelFiveData.flags.length;

      levelFiveShow.classList.toggle("is-hidden", !canShow);
      levelFiveShow.disabled = !canShow;

      if (state.levelFive.moving) {
        levelFiveStatus.textContent = "The character is moving toward the next Computer Science connection";
      } else if (state.levelFive.currentFlagIndex === levelFiveData.flags.length - 1) {
        levelFiveStatus.textContent = "Flag 8 is complete. Flag 9 takes you back to the map.";
      } else if (state.levelFive.currentFlagIndex >= 0) {
        const nextOrder = Math.min(
          levelFiveData.flags.length,
          state.levelFive.currentFlagIndex + 2
        );
        levelFiveStatus.textContent = `Flag ${state.levelFive.currentFlagIndex + 1} is ready. Next is Flag ${nextOrder}.`;
      } else {
        levelFiveStatus.textContent = "Travel to Flag 1 in progress";
      }
    }

    if (state.view === "level-eight") {
      const canShow =
        !state.levelEight.moving &&
        state.levelEight.ready &&
        state.levelEight.currentFlagIndex >= 0 &&
        state.levelEight.currentFlagIndex < levelEightData.flags.length;

      levelEightShow.classList.toggle("is-hidden", !canShow);
      levelEightShow.disabled = !canShow;

      if (state.levelEight.moving) {
        levelEightStatus.textContent = "The character is moving toward the next AI problem";
      } else if (state.levelEight.currentFlagIndex === levelEightData.flags.length - 1) {
        levelEightStatus.textContent = "The last problem is complete. The portal on the right takes you back to the map.";
      } else if (state.levelEight.currentFlagIndex >= 0) {
        const nextOrder = Math.min(
          levelEightData.flags.length,
          state.levelEight.currentFlagIndex + 2
        );
        levelEightStatus.textContent = `Flag ${state.levelEight.currentFlagIndex + 1} is ready. Next is Flag ${nextOrder}.`;
      } else {
        levelEightStatus.textContent = "Travel to Flag 1 in progress";
      }
    }

    if (state.view === "level-global") {
      const canShow =
        !state.levelGlobal.moving &&
        state.levelGlobal.ready &&
        state.levelGlobal.currentFlagIndex >= 0 &&
        state.levelGlobal.currentFlagIndex < levelGlobalData.flags.length;

      levelGlobalShow.classList.toggle("is-hidden", !canShow);
      levelGlobalShow.disabled = !canShow;

      if (state.levelGlobal.moving) {
        levelGlobalStatus.textContent = "The character is moving toward the next AI dimension";
      } else if (state.levelGlobal.currentFlagIndex === levelGlobalData.flags.length - 1) {
        levelGlobalStatus.textContent = "The second flag is complete. The portal on the right takes you back to the map.";
      } else if (state.levelGlobal.currentFlagIndex >= 0) {
        levelGlobalStatus.textContent = "Flag 1 is ready. Next is Flag 2.";
      } else {
        levelGlobalStatus.textContent = "Travel to Flag 1 in progress";
      }
    }

    if (state.view === "level-six") {
      const canEnterMuseum =
        state.levelSix.ready &&
        !state.levelSix.moving &&
        state.levelSix.currentTarget === "museum";
      const canEnterVenues =
        state.levelSix.ready &&
        !state.levelSix.moving &&
        state.levelSix.currentTarget === "venues";
      const canReturnWorld =
        state.levelSix.ready &&
        !state.levelSix.moving &&
        state.levelSix.currentTarget === "world";

      levelSixEnterButton.classList.toggle(
        "is-hidden",
        !canEnterMuseum && !canEnterVenues && !canReturnWorld
      );
      levelSixEnterButton.disabled = !canEnterMuseum && !canEnterVenues && !canReturnWorld;
      levelSixEnterButton.textContent = canEnterMuseum
        ? "Teleport to Museum"
        : canEnterVenues
          ? "Enter Library"
          : canReturnWorld
            ? "Return to Whole Map"
            : "Teleport";

      if (state.levelSix.moving) {
        levelSixStatus.textContent = "The character is moving toward the selected point";
      } else if (canEnterMuseum) {
        levelSixStatus.textContent = "You reached the portal. Do you want to teleport into the museum?";
      } else if (canEnterVenues) {
        levelSixStatus.textContent = "You reached the NPC. You can enter the library level for books and conferences.";
      } else if (canReturnWorld) {
        levelSixStatus.textContent = "You reached the exit portal. Do you want to return to the world map?";
      } else if (state.levelSix.ready) {
        levelSixStatus.textContent = "Choose the museum or the guide below";
      } else {
        levelSixStatus.textContent = "The character is arriving from the left toward the starting point";
      }
    }

    if (state.view === "level-six-museum") {
      const canExitMuseum =
        !state.levelSixMuseum.moving && state.levelSixMuseum.currentTarget === "return";

      levelSixMuseumExitButton.classList.toggle("is-hidden", !canExitMuseum);
      levelSixMuseumExitButton.disabled = !canExitMuseum;

      if (state.levelSixMuseum.moving) {
        levelSixMuseumStatus.textContent = "The character is moving toward the selected statue";
      } else if (canExitMuseum) {
        levelSixMuseumStatus.textContent = "You reached the portal. Do you want to return to the museum hub?";
      } else if (state.levelSixMuseum.currentFigureIndex >= 0) {
        const figure = levelSixMuseumData.figures[state.levelSixMuseum.currentFigureIndex];
        levelSixMuseumStatus.textContent = `${figure.name} is ready. Click another statue for the next AI figure.`;
      } else {
        levelSixMuseumStatus.textContent = "Choose a statue to see its contribution to AI";
      }
    }

    if (state.view === "level-six-venues") {
      const canExitVenues =
        !state.levelSixVenues.moving && state.levelSixVenues.currentTarget === "return";

      levelSixVenuesExitButton.classList.toggle("is-hidden", !canExitVenues);
      levelSixVenuesExitButton.disabled = !canExitVenues;

      if (state.levelSixVenues.moving) {
        levelSixVenuesStatus.textContent = "The character is moving toward the selected item";
      } else if (canExitVenues) {
        levelSixVenuesStatus.textContent = "You reached the portal. Do you want to return to Level 6 Hub?";
      } else if (state.levelSixVenues.currentItemIndex >= 0) {
        const item = levelSixVenuesData.items[state.levelSixVenues.currentItemIndex];
        const label = item.kind === "book" ? "Book" : "Video player";
        levelSixVenuesStatus.textContent = `${label} ${item.order <= 5 ? item.order : item.order - 5} is ready. Choose another item for the next piece of information.`;
      } else {
        levelSixVenuesStatus.textContent = "Choose a book at the top or a video player at the bottom";
      }
    }
  }

  function render() {
    renderWorldPins();
    renderLevelOnePins();
    renderLevelTwoPins();
    renderLevelThreePins();
    renderLevelFourPins();
    renderLevelFivePins();
    renderLevelEightPins();
    renderLevelGlobalPins();
    renderLevelSixMuseumPins();
    renderLevelSixVenuesPins();
    updateWorldDetails();
    updateStats();
    updateWorldButtons();
    updateViewVisibility();
    updateSublevelState();
    placeWorldPlayer();
    placeLevelZeroPlayer();
    placeLevelOnePlayer();
    placeLevelTwoPlayer();
    placeLevelThreePlayer();
    placeLevelFourPlayer();
    placeLevelFivePlayer();
    placeLevelEightPlayer();
    placeLevelGlobalPlayer();
    placeLevelSixPlayer();
    placeLevelSixMuseumPlayer();
    placeLevelSixVenuesPlayer();
  }

  function makeTickBridge(target) {
    return {
      get animationFrame() {
        return target.animationFrame;
      },
      set animationFrame(value) {
        target.animationFrame = value;
      },
      get spriteClock() {
        return target.spriteClock;
      },
      set spriteClock(value) {
        target.spriteClock = value;
      },
      get spriteFrame() {
        return target.spriteFrame;
      },
      set spriteFrame(value) {
        target.spriteFrame = value;
      }
    };
  }

  function animatePath(from, to, assignPosition, assignDirection, tickState, applySprite) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const distance = Math.hypot(dx, dy);
    const duration = Math.max(420, distance * 2.6);
    const startTime = performance.now();

    assignDirection(dx >= 0 ? "right" : "left");
    tickState.spriteClock = 0;
    tickState.spriteFrame = 0;

    return new Promise((resolve) => {
      function step(timestamp) {
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);

        assignPosition({
          x: from.x + dx * progress,
          y: from.y + dy * progress
        });

        tickState.spriteClock += timestamp - (tickState.animationFrame || timestamp);
        if (tickState.spriteClock >= 140) {
          tickState.spriteClock = 0;
          tickState.spriteFrame = (tickState.spriteFrame + 1) % 2;
        }

        tickState.animationFrame = timestamp;
        applySprite();

        if (progress < 1) {
          requestAnimationFrame(step);
          return;
        }

        assignPosition({ x: to.x, y: to.y });
        applySprite();
        resolve();
      }

      requestAnimationFrame(step);
    });
  }

  async function animateRoute(points, assignPosition, assignDirection, tickState, applySprite) {
    for (let index = 0; index < points.length - 1; index += 1) {
      await animatePath(
        points[index],
        points[index + 1],
        assignPosition,
        assignDirection,
        tickState,
        applySprite
      );
    }
  }

  function getLevelSixRoute(anchor, target, fromPoint) {
    let route = [];

    if (anchor === "hub" && target === "museum") {
      route = levelSixData.routes.hubToMuseum;
    } else if (anchor === "hub" && target === "venues") {
      route = levelSixData.routes.hubToVenues;
    } else if (anchor === "hub" && target === "world") {
      route = levelSixData.routes.hubToWorld;
    } else if (anchor === "museum" && target === "world") {
      route = levelSixData.routes.museumToWorld;
    } else if (anchor === "venues" && target === "world") {
      route = levelSixData.routes.venuesToWorld;
    } else if (anchor === "museum" && target === "venues") {
      route = levelSixData.routes.museumToVenues;
    } else if (anchor === "venues" && target === "museum") {
      route = levelSixData.routes.venuesToMuseum;
    } else if (anchor === "world" && target === "museum") {
      route = levelSixData.routes.worldToMuseum;
    } else if (anchor === "world" && target === "venues") {
      route = levelSixData.routes.worldToVenues;
    }

    return [fromPoint, ...route];
  }

  function getLevelSixVenuesLanes() {
    const books = levelSixVenuesData.items
      .filter((item) => item.kind === "book")
      .map((item) => ({ x: item.stopX, y: item.stopY, id: item.id }));
    const videos = levelSixVenuesData.items
      .filter((item) => item.kind === "video")
      .map((item) => ({ x: item.stopX, y: item.stopY, id: item.id }));

    return { books, videos };
  }

  function getLaneSegment(points, startIndex, endIndex) {
    if (startIndex === endIndex) {
      return [];
    }

    if (startIndex < endIndex) {
      return points.slice(startIndex + 1, endIndex + 1);
    }

    return points.slice(endIndex, startIndex).reverse();
  }

  function getLevelSixVenuesRouteToItem(fromPoint, previousIndex, previousTarget, targetIndex) {
    const { books, videos } = getLevelSixVenuesLanes();
    const targetItem = levelSixVenuesData.items[targetIndex];
    const targetLane = targetItem.kind === "book" ? books : videos;
    const targetLaneIndex = targetItem.kind === "book" ? targetIndex : targetIndex - books.length;
    const route = [fromPoint];

    if (previousTarget === "return") {
      route.push(...videos.slice().reverse(), levelSixVenuesData.start);
    } else if (previousIndex >= 0) {
      const previousItem = levelSixVenuesData.items[previousIndex];
      const previousLane = previousItem.kind === "book" ? books : videos;
      const previousLaneIndex =
        previousItem.kind === "book" ? previousIndex : previousIndex - books.length;

      if (previousItem.kind === targetItem.kind) {
        route.push(...getLaneSegment(previousLane, previousLaneIndex, targetLaneIndex));
      } else {
        route.push(
          ...getLaneSegment(previousLane, previousLaneIndex, 0),
          levelSixVenuesData.start,
          ...targetLane.slice(0, targetLaneIndex + 1)
        );
      }
    } else {
      route.push(...targetLane.slice(0, targetLaneIndex + 1));
    }

    return route;
  }

  function getLevelSixVenuesRouteToExit(fromPoint, previousIndex) {
    const { books, videos } = getLevelSixVenuesLanes();
    const route = [fromPoint];

    if (previousIndex >= 0) {
      const previousItem = levelSixVenuesData.items[previousIndex];
      if (previousItem.kind === "book") {
        route.push(
          ...getLaneSegment(books, previousIndex, books.length - 1),
          videos[videos.length - 1],
          levelSixVenuesData.exitStop
        );
      } else {
        const videoIndex = previousIndex - books.length;
        route.push(
          ...getLaneSegment(videos, videoIndex, videos.length - 1),
          levelSixVenuesData.exitStop
        );
      }
    } else {
      route.push(...videos, levelSixVenuesData.exitStop);
    }

    return route;
  }

  async function moveWorldTo(targetIndex) {
    if (state.moving || state.view !== "world" || targetIndex < 0 || targetIndex >= levels.length) {
      return;
    }

    state.selectedIndex = targetIndex;

    if (targetIndex === state.currentIndex) {
      render();
      return;
    }

    state.moving = true;
    render();

    const direction = targetIndex > state.currentIndex ? 1 : -1;
    let cursor = state.currentIndex;

    while (cursor !== targetIndex) {
      const nextIndex = cursor + direction;
      await animatePath(
        levels[cursor],
        levels[nextIndex],
        (position) => {
          state.player = position;
        },
        (nextDirection) => {
          state.direction = nextDirection;
        },
        makeTickBridge(state),
        placeWorldPlayer
      );
      state.currentIndex = nextIndex;
      cursor = nextIndex;
      render();
    }

    state.moving = false;
    state.animationFrame = 0;
    state.spriteFrame = 0;
    render();
  }

  function renderMedia(media) {
    if (!media) {
      return "";
    }

    if (media.kind === "image") {
      return `
        <div class="media-frame image-frame">
          <img src="${media.src}" alt="${escapeHtml(media.alt || "Lesson image")}" class="lesson-image">
        </div>
      `;
    }

    if (media.kind === "youtube-link") {
      return `
        <div class="media-frame video-link-frame">
          <a class="youtube-link-card" href="${media.url}" target="_blank" rel="noopener noreferrer">
            <img
              src="https://img.youtube.com/vi/${media.videoId}/hqdefault.jpg"
              alt="YouTube video preview"
              class="youtube-thumb"
            >
            <span class="youtube-link-copy">
              <strong>YouTube Video</strong>
              <small>${escapeHtml(media.label || "Open on YouTube")}</small>
            </span>
          </a>
        </div>
      `;
    }

    return `
      <div class="media-frame">
        <div class="media-visual visual-${media.visualId}">
          <div class="visual-caption">${media.visualId.replaceAll("-", " ")}</div>
        </div>
      </div>
    `;
  }

  function renderLessonContent(data, eyebrow) {
    const searchChips = data.searchTerms
      .map((term) => `<span class="search-chip">${escapeHtml(term)}</span>`)
      .join("");
    const stepItems = data.steps
      .map((step) => `<li>${escapeHtml(step)}</li>`)
      .join("");
    const bulletItems = data.bullets
      ? data.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")
      : "";
    const introParagraphs = data.bodyIntro
      ? data.bodyIntro.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")
      : `
        <p>${escapeHtml(data.summary)}</p>
        <p>${escapeHtml(data.simple)}</p>
      `;
    const quoteBlock = data.quote
      ? `
        <blockquote class="presentation-quote">
          ${data.quote.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
        </blockquote>
      `
      : "";
    const processFlow = data.process
      ? `
        <div class="process-flow">
          ${data.process.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
        </div>
      `
      : "";

    return `
      <p class="section-kicker">${escapeHtml(eyebrow)}</p>
      <h3 id="lesson-modal-title">${escapeHtml(data.title)}</h3>
      ${renderMedia(data.media)}
      ${introParagraphs}
      ${processFlow}
      <div class="modal-section">
        <h4>Real-life project example</h4>
        <p><strong>${escapeHtml(data.project)}</strong></p>
      </div>
      <div class="modal-section">
        <h4>Search ideas</h4>
        <div class="search-grid">${searchChips}</div>
      </div>
      <div class="modal-section">
        <h4>How it works in code</h4>
        <ol class="detail-list ordered-list">${stepItems}</ol>
        <pre class="code-block"><code>${escapeHtml(data.code)}</code></pre>
      </div>
      ${bulletItems ? `<div class="modal-section"><h4>Why it matters</h4><ul class="detail-list">${bulletItems}</ul></div>` : ""}
      <div class="modal-section">
        <h4>Game story</h4>
        <p>${escapeHtml(data.story)}</p>
      </div>
      ${quoteBlock}
    `;
  }

  function openLessonModal(data, eyebrow) {
    lessonModalBody.innerHTML = renderLessonContent(data, eyebrow);
    state.modalOpen = true;
    render();
  }

  function openWelcomeTutorial() {
    state.welcomeTutorialOpen = true;
    lessonModalBody.innerHTML = `
      <p class="section-kicker">Tutorial</p>
      <h3 id="lesson-modal-title">How the AI map works</h3>
      <p>
        This project is an interactive AI journey. Each level focuses on one big topic and
        helps you understand AI step by step, from the basics to advanced ideas.
      </p>
      <div class="modal-section">
        <h4>How to use it</h4>
        <ul class="detail-list">
          <li>Click a flag on the world map to move the character to that level.</li>
          <li>When the character reaches the level, press <strong>Travel</strong> to enter it.</li>
          <li>Inside a level, click the next important object such as a flag, statue, book, video player, or portal.</li>
          <li>When the character arrives, use <strong>Show</strong> or confirm the action to read the information.</li>
          <li>Use portals to return to the world map or to move into special scenes.</li>
        </ul>
      </div>
      <div class="modal-section">
        <h4>Quick examples</h4>
        <div class="tutorial-examples">
          <article class="tutorial-example">
            <div class="tutorial-shot tutorial-shot-travel">
              <span class="tutorial-travel-pill">Travel</span>
              <span class="tutorial-cursor tutorial-cursor-travel">↖</span>
            </div>
            <p class="tutorial-caption">When you reach an important level, the <strong>Travel</strong> button appears and takes you into the new scene.</p>
          </article>
          <article class="tutorial-example">
            <div class="tutorial-shot tutorial-shot-flag">
              <img src="assets/StandBy.png" alt="" class="tutorial-player">
              <div class="tutorial-flag-stack">
                <img src="assets/Flag.png" alt="">
                <span class="tutorial-flag-number">1</span>
                <span class="tutorial-flag-name">Data Signals</span>
              </div>
              <span class="tutorial-cursor tutorial-cursor-flag">↖</span>
            </div>
            <p class="tutorial-caption">Click a flag to move the character and unlock the next piece of information on the route.</p>
          </article>
          <article class="tutorial-example">
            <div class="tutorial-shot tutorial-shot-portal">
              <img src="assets/portal_back.png" alt="" class="tutorial-portal-image">
            </div>
            <p class="tutorial-caption">Portals send you back to the world map or into special scenes inside the experience.</p>
          </article>
        </div>
      </div>
      <div class="modal-section">
        <h4>What it is about</h4>
        <p>
          The map presents AI as an educational adventure: foundations, subfields, theory,
          experiments, design, connections with Computer Science, important problems, open
          questions, people, venues, and the global and local AI ecosystem.
        </p>
      </div>
      <div class="modal-section">
        <h4>Tip</h4>
        <p>
          The best experience is to go through the levels in order, because each new level
          builds on the ideas from the previous ones.
        </p>
      </div>
    `;
    state.modalOpen = true;
    render();
  }

  function openLevelIntroModal(levelKey) {
    const intro = LEVEL_INTROS[levelKey];
    if (!intro) {
      return;
    }

    lessonModalBody.innerHTML = `
      <p class="section-kicker">${escapeHtml(intro.label)}</p>
      <h3 id="lesson-modal-title">${escapeHtml(intro.title)}</h3>
      <div class="media-frame image-frame level-intro-banner-frame">
        <img src="${LEVEL_REACHED_IMAGE}" alt="New level reached" class="lesson-image level-intro-banner">
      </div>
      <div class="modal-section">
        <h4>Theme</h4>
        <p>${escapeHtml(intro.theme)}</p>
      </div>
      <div class="modal-section">
        <h4>About this level</h4>
        <p>${escapeHtml(intro.description)}</p>
      </div>
    `;
    state.modalOpen = true;
    render();
  }

  function renderMuseumFigureContent(figure) {
    const contributionItems = figure.contributions
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    const significanceItems = figure.significance
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    return `
      <p class="section-kicker">Museum Figure</p>
      <h3 id="lesson-modal-title">${escapeHtml(figure.name)}</h3>
      <p class="museum-years">${escapeHtml(figure.years)}</p>
      <div class="media-frame image-frame museum-portrait-frame">
        <img src="${figure.image}" alt="${escapeHtml(figure.name)}" class="lesson-image museum-portrait-image">
      </div>
      <p>${escapeHtml(figure.summary)}</p>
      <div class="modal-section">
        <h4>Key contributions to AI</h4>
        <ul class="detail-list">${contributionItems}</ul>
      </div>
      <div class="modal-section">
        <h4>Why this person matters</h4>
        <ul class="detail-list">${significanceItems}</ul>
      </div>
    `;
  }

  function openMuseumFigureModal(figure) {
    lessonModalBody.innerHTML = renderMuseumFigureContent(figure);
    state.modalOpen = true;
    render();
  }

  function renderLevelSixVenuesContent(item) {
    const focusItems = item.focus
      .map((entry) => `<li>${escapeHtml(entry)}</li>`)
      .join("");
    const significanceItems = item.significance
      .map((entry) => `<li>${escapeHtml(entry)}</li>`)
      .join("");
    const typeLabel = item.kind === "book" ? "Important Book" : "Conference Video";
    const slotLabel = item.kind === "book" ? `Book ${item.order}` : `Video ${item.order - 5}`;
    const mediaBlock =
      item.kind === "book"
        ? ""
        : `
      <div class="media-frame image-frame museum-portrait-frame">
        <img src="${item.image}" alt="${escapeHtml(item.title)}" class="lesson-image museum-portrait-image">
      </div>
    `;
    const extraIntro = item.groupIntro ? `<p>${escapeHtml(item.groupIntro)}</p>` : "";
    const factBlock = item.interestingFact
      ? `
      <div class="modal-section">
        <h4>Interesting fact</h4>
        <p>${escapeHtml(item.interestingFact)}</p>
      </div>
    `
      : "";

    return `
      <p class="section-kicker">${escapeHtml(typeLabel)}</p>
      <h3 id="lesson-modal-title">${escapeHtml(item.title)}</h3>
      <p class="museum-years">${escapeHtml(slotLabel)}</p>
      ${mediaBlock}
      ${extraIntro}
      <p>${escapeHtml(item.summary)}</p>
      <div class="modal-section">
        <h4>Main ideas</h4>
        <ul class="detail-list">${focusItems}</ul>
      </div>
      ${factBlock}
      <div class="modal-section">
        <h4>Why it matters</h4>
        <ul class="detail-list">${significanceItems}</ul>
      </div>
    `;
  }

  function openLevelSixVenuesModal(item) {
    lessonModalBody.innerHTML = renderLevelSixVenuesContent(item);
    state.modalOpen = true;
    render();
  }

  function closeLessonModalHandler() {
    state.modalOpen = false;
    const shouldPlayIntroDrop = state.welcomeTutorialOpen && !state.introDropPlayed;
    state.welcomeTutorialOpen = false;
    render();
    if (shouldPlayIntroDrop) {
      playIntroDrop();
    }
  }

  function playIntroDrop() {
    if (state.introDrop.active || state.introDropPlayed || state.view !== "world") {
      return;
    }

    const landingTarget = levels[0];
    const startY = -180;
    const endY = landingTarget.y;
    const duration = 900;
    const startTime = performance.now();

    state.introDropPlayed = true;
    state.introDrop.active = true;
    state.moving = true;
    state.currentIndex = 0;
    state.selectedIndex = 0;
    state.direction = "right";
    state.spriteFrame = 0;
    state.animationFrame = 0;
    state.player = { x: landingTarget.x, y: startY };
    placeWorldPlayer();
    render();

    function step(timestamp) {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      state.player = {
        x: landingTarget.x,
        y: startY + (endY - startY) * eased
      };

      state.introDrop.clock += timestamp - (state.introDrop.animationFrame || timestamp);
      if (state.introDrop.clock >= 120) {
        state.introDrop.clock = 0;
        state.introDrop.frame = (state.introDrop.frame + 1) % 2;
      }

      state.introDrop.animationFrame = timestamp;
      placeWorldPlayer();

      if (progress < 1) {
        requestAnimationFrame(step);
        return;
      }

      state.player = { x: landingTarget.x, y: endY };
      state.moving = false;
      state.introDrop.active = false;
      state.introDrop.frame = 0;
      state.introDrop.clock = 0;
      state.introDrop.animationFrame = 0;
      placeWorldPlayer();
      render();
    }

    requestAnimationFrame(step);
  }

  async function enterLevelZero() {
    state.view = "level-zero";
    state.activeSublevel = "level-zero";
    state.levelZero.moving = true;
    state.levelZero.ready = false;
    state.levelZero.player = { x: levelZeroData.start.x, y: levelZeroData.start.y };
    state.modalOpen = false;
    render();
    openLevelIntroModal("level-zero");

    await animatePath(
      levelZeroData.start,
      levelZeroData.flag,
      (position) => {
        state.levelZero.player = position;
      },
      (direction) => {
        state.levelZero.direction = direction;
      },
      makeTickBridge(state.levelZero),
      placeLevelZeroPlayer
    );

    state.levelZero.moving = false;
    state.levelZero.animationFrame = 0;
    state.levelZero.spriteFrame = 0;
    state.levelZero.ready = true;
    render();
  }

  async function exitLevelZero() {
    if (state.levelZero.moving) {
      return;
    }

    state.levelZero.moving = true;
    state.modalOpen = false;
    render();

    await animatePath(
      levelZeroData.flag,
      levelZeroData.exit,
      (position) => {
        state.levelZero.player = position;
      },
      (direction) => {
        state.levelZero.direction = direction;
      },
      makeTickBridge(state.levelZero),
      placeLevelZeroPlayer
    );

    state.levelZero.moving = false;
    state.levelZero.ready = false;
    state.levelZero.animationFrame = 0;
    state.levelZero.spriteFrame = 0;
    state.view = "world";
    state.activeSublevel = null;
    state.selectedIndex = 0;
    render();
  }

  async function enterLevelOne() {
    state.view = "level-one";
    state.activeSublevel = "level-one";
    state.levelOne.moving = true;
    state.levelOne.ready = false;
    state.levelOne.currentFlagIndex = -1;
    state.levelOne.player = { x: levelOneData.start.x, y: levelOneData.start.y };
    state.modalOpen = false;
    render();
    openLevelIntroModal("level-one");

    const firstFlag = levelOneData.flags[0];
    await animatePath(
      levelOneData.start,
      firstFlag,
      (position) => {
        state.levelOne.player = position;
      },
      (direction) => {
        state.levelOne.direction = direction;
      },
      makeTickBridge(state.levelOne),
      placeLevelOnePlayer
    );

    state.levelOne.moving = false;
    state.levelOne.ready = true;
    state.levelOne.currentFlagIndex = 0;
    state.levelOne.animationFrame = 0;
    state.levelOne.spriteFrame = 0;
    render();
  }

  async function moveLevelOneTo(targetIndex) {
    if (
      state.view !== "level-one" ||
      state.levelOne.moving ||
      targetIndex < 0 ||
      targetIndex > levelOneData.flags.length
    ) {
      return;
    }

    if (targetIndex <= state.levelOne.currentFlagIndex) {
      return;
    }

    state.levelOne.moving = true;
    state.levelOne.ready = false;
    state.modalOpen = false;
    render();

    let fromPoint =
      state.levelOne.currentFlagIndex >= 0
        ? levelOneData.flags[state.levelOne.currentFlagIndex]
        : levelOneData.start;

    for (let cursor = state.levelOne.currentFlagIndex + 1; cursor <= targetIndex; cursor += 1) {
      const toPoint = levelOneData.flags[cursor];
      await animatePath(
        fromPoint,
        toPoint,
        (position) => {
          state.levelOne.player = position;
        },
        (direction) => {
          state.levelOne.direction = direction;
        },
        makeTickBridge(state.levelOne),
        placeLevelOnePlayer
      );
      state.levelOne.currentFlagIndex = cursor;
      fromPoint = toPoint;
      render();
    }

    state.levelOne.moving = false;
    state.levelOne.ready = true;
    state.levelOne.animationFrame = 0;
    state.levelOne.spriteFrame = 0;
    render();
  }

  async function enterLevelTwo() {
    state.view = "level-two";
    state.activeSublevel = "level-two";
    state.levelTwo.moving = true;
    state.levelTwo.ready = false;
    state.levelTwo.currentFlagIndex = -1;
    state.levelTwo.player = { x: levelTwoData.start.x, y: levelTwoData.start.y };
    state.modalOpen = false;
    render();
    openLevelIntroModal("level-two");

    const firstFlag = levelTwoData.flags[0];
    await animatePath(
      levelTwoData.start,
      firstFlag,
      (position) => {
        state.levelTwo.player = position;
      },
      (direction) => {
        state.levelTwo.direction = direction;
      },
      makeTickBridge(state.levelTwo),
      placeLevelTwoPlayer
    );

    state.levelTwo.moving = false;
    state.levelTwo.ready = true;
    state.levelTwo.currentFlagIndex = 0;
    state.levelTwo.animationFrame = 0;
    state.levelTwo.spriteFrame = 0;
    render();
  }

  async function moveLevelTwoTo(targetIndex) {
    if (
      state.view !== "level-two" ||
      state.levelTwo.moving ||
      targetIndex < 0 ||
      targetIndex >= levelTwoData.flags.length
    ) {
      return;
    }

    if (targetIndex <= state.levelTwo.currentFlagIndex) {
      return;
    }

    state.levelTwo.moving = true;
    state.levelTwo.ready = false;
    state.modalOpen = false;
    render();

    let fromPoint =
      state.levelTwo.currentFlagIndex >= 0
        ? levelTwoData.flags[state.levelTwo.currentFlagIndex]
        : levelTwoData.start;

    for (let cursor = state.levelTwo.currentFlagIndex + 1; cursor <= targetIndex; cursor += 1) {
      const toPoint = levelTwoData.flags[cursor];
      await animatePath(
        fromPoint,
        toPoint,
        (position) => {
          state.levelTwo.player = position;
        },
        (direction) => {
          state.levelTwo.direction = direction;
        },
        makeTickBridge(state.levelTwo),
        placeLevelTwoPlayer
      );
      state.levelTwo.currentFlagIndex = cursor;
      fromPoint = toPoint;
      render();

      if (cursor === levelTwoData.flags.length - 1) {
        state.levelTwo.moving = false;
        state.levelTwo.ready = false;
        state.levelTwo.animationFrame = 0;
        state.levelTwo.spriteFrame = 0;
        state.view = "world";
        state.activeSublevel = null;
        state.selectedIndex = 2;
        render();
        return;
      }
    }

    state.levelTwo.moving = false;
    state.levelTwo.ready = true;
    state.levelTwo.animationFrame = 0;
    state.levelTwo.spriteFrame = 0;
    render();
  }

  async function enterLevelThree() {
    state.view = "level-three";
    state.activeSublevel = "level-three";
    state.levelThree.moving = true;
    state.levelThree.ready = false;
    state.levelThree.currentFlagIndex = -1;
    state.levelThree.player = { x: levelThreeData.start.x, y: levelThreeData.start.y };
    state.modalOpen = false;
    render();
    openLevelIntroModal("level-three");

    const firstFlag = levelThreeData.flags[0];
    await animatePath(
      levelThreeData.start,
      firstFlag,
      (position) => {
        state.levelThree.player = position;
      },
      (direction) => {
        state.levelThree.direction = direction;
      },
      makeTickBridge(state.levelThree),
      placeLevelThreePlayer
    );

    state.levelThree.moving = false;
    state.levelThree.ready = true;
    state.levelThree.currentFlagIndex = 0;
    state.levelThree.animationFrame = 0;
    state.levelThree.spriteFrame = 0;
    render();
  }

  async function moveLevelThreeTo(targetIndex) {
    if (
      state.view !== "level-three" ||
      state.levelThree.moving ||
      targetIndex < 0 ||
      targetIndex > levelThreeData.flags.length
    ) {
      return;
    }

    if (targetIndex <= state.levelThree.currentFlagIndex) {
      return;
    }

    state.levelThree.moving = true;
    state.levelThree.ready = false;
    state.modalOpen = false;
    render();

    let fromPoint =
      state.levelThree.currentFlagIndex >= 0
        ? levelThreeData.flags[state.levelThree.currentFlagIndex]
        : levelThreeData.start;

    for (let cursor = state.levelThree.currentFlagIndex + 1; cursor <= targetIndex; cursor += 1) {
      const toPoint = levelThreeData.flags[cursor];
      await animatePath(
        fromPoint,
        toPoint,
        (position) => {
          state.levelThree.player = position;
        },
        (direction) => {
          state.levelThree.direction = direction;
        },
        makeTickBridge(state.levelThree),
        placeLevelThreePlayer
      );
      state.levelThree.currentFlagIndex = cursor;
      fromPoint = toPoint;
      render();
    }

    state.levelThree.moving = false;
    state.levelThree.ready = true;
    state.levelThree.animationFrame = 0;
    state.levelThree.spriteFrame = 0;
    render();
  }

  async function returnHomeFromLevelThree() {
    if (
      state.view !== "level-three" ||
      state.levelThree.moving ||
      state.levelThree.currentFlagIndex !== levelThreeData.flags.length - 1
    ) {
      return;
    }

    state.levelThree.moving = true;
    state.levelThree.ready = false;
    state.modalOpen = false;
    render();

    await animatePath(
      levelThreeData.flags[levelThreeData.flags.length - 1],
      levelThreeData.home,
      (position) => {
        state.levelThree.player = position;
      },
      (direction) => {
        state.levelThree.direction = direction;
      },
      makeTickBridge(state.levelThree),
      placeLevelThreePlayer
    );

    state.levelThree.moving = false;
    state.levelThree.currentFlagIndex = -1;
    state.levelThree.ready = false;
    state.levelThree.animationFrame = 0;
    state.levelThree.spriteFrame = 0;
    state.view = "world";
    state.activeSublevel = null;
    state.selectedIndex = 3;
    render();
  }

  async function enterLevelFour() {
    state.view = "level-four";
    state.activeSublevel = "level-four";
    state.levelFour.moving = true;
    state.levelFour.ready = false;
    state.levelFour.currentFlagIndex = -1;
    state.levelFour.player = { x: levelFourData.start.x, y: levelFourData.start.y };
    state.modalOpen = false;
    render();
    openLevelIntroModal("level-four");

    const firstFlag = levelFourData.flags[0];
    await animatePath(
      levelFourData.start,
      firstFlag,
      (position) => {
        state.levelFour.player = position;
      },
      (direction) => {
        state.levelFour.direction = direction;
      },
      makeTickBridge(state.levelFour),
      placeLevelFourPlayer
    );

    state.levelFour.moving = false;
    state.levelFour.ready = true;
    state.levelFour.currentFlagIndex = 0;
    state.levelFour.animationFrame = 0;
    state.levelFour.spriteFrame = 0;
    render();
  }

  async function moveLevelFourTo(targetIndex) {
    if (
      state.view !== "level-four" ||
      state.levelFour.moving ||
      targetIndex < 0 ||
      targetIndex > levelFourData.flags.length
    ) {
      return;
    }

    if (targetIndex <= state.levelFour.currentFlagIndex) {
      return;
    }

    state.levelFour.moving = true;
    state.levelFour.ready = false;
    state.modalOpen = false;
    render();

    let fromPoint =
      state.levelFour.currentFlagIndex >= 0
        ? levelFourData.flags[state.levelFour.currentFlagIndex]
        : levelFourData.start;

    for (let cursor = state.levelFour.currentFlagIndex + 1; cursor <= targetIndex; cursor += 1) {
      const toPoint = levelFourData.flags[cursor];
      await animatePath(
        fromPoint,
        toPoint,
        (position) => {
          state.levelFour.player = position;
        },
        (direction) => {
          state.levelFour.direction = direction;
        },
        makeTickBridge(state.levelFour),
        placeLevelFourPlayer
      );
      state.levelFour.currentFlagIndex = cursor;
      fromPoint = toPoint;
      render();
    }

    state.levelFour.moving = false;
    state.levelFour.ready = true;
    state.levelFour.animationFrame = 0;
    state.levelFour.spriteFrame = 0;
    render();
  }

  async function returnHomeFromLevelFour() {
    if (
      state.view !== "level-four" ||
      state.levelFour.moving ||
      state.levelFour.currentFlagIndex !== levelFourData.flags.length - 1
    ) {
      return;
    }

    state.levelFour.moving = true;
    state.levelFour.ready = false;
    state.modalOpen = false;
    render();

    await animatePath(
      levelFourData.flags[levelFourData.flags.length - 1],
      levelFourData.home,
      (position) => {
        state.levelFour.player = position;
      },
      (direction) => {
        state.levelFour.direction = direction;
      },
      makeTickBridge(state.levelFour),
      placeLevelFourPlayer
    );

    state.levelFour.moving = false;
    state.levelFour.currentFlagIndex = -1;
    state.levelFour.ready = false;
    state.levelFour.animationFrame = 0;
    state.levelFour.spriteFrame = 0;
    state.view = "world";
    state.activeSublevel = null;
    state.selectedIndex = 4;
    render();
  }

  async function enterLevelFive() {
    state.view = "level-five";
    state.activeSublevel = "level-five";
    state.levelFive.moving = true;
    state.levelFive.ready = false;
    state.levelFive.currentFlagIndex = -1;
    state.levelFive.player = { x: levelFiveData.start.x, y: levelFiveData.start.y };
    state.modalOpen = false;
    render();
    openLevelIntroModal("level-five");

    const firstFlag = levelFiveData.flags[0];
    await animatePath(
      levelFiveData.start,
      firstFlag,
      (position) => {
        state.levelFive.player = position;
      },
      (direction) => {
        state.levelFive.direction = direction;
      },
      makeTickBridge(state.levelFive),
      placeLevelFivePlayer
    );

    state.levelFive.moving = false;
    state.levelFive.ready = true;
    state.levelFive.currentFlagIndex = 0;
    state.levelFive.animationFrame = 0;
    state.levelFive.spriteFrame = 0;
    render();
  }

  async function moveLevelFiveTo(targetIndex) {
    if (
      state.view !== "level-five" ||
      state.levelFive.moving ||
      targetIndex < 0 ||
      targetIndex > levelFiveData.flags.length
    ) {
      return;
    }

    if (targetIndex <= state.levelFive.currentFlagIndex) {
      return;
    }

    state.levelFive.moving = true;
    state.levelFive.ready = false;
    state.modalOpen = false;
    render();

    let fromPoint =
      state.levelFive.currentFlagIndex >= 0
        ? levelFiveData.flags[state.levelFive.currentFlagIndex]
        : levelFiveData.start;

    for (let cursor = state.levelFive.currentFlagIndex + 1; cursor <= targetIndex; cursor += 1) {
      const toPoint = levelFiveData.flags[cursor];
      await animatePath(
        fromPoint,
        toPoint,
        (position) => {
          state.levelFive.player = position;
        },
        (direction) => {
          state.levelFive.direction = direction;
        },
        makeTickBridge(state.levelFive),
        placeLevelFivePlayer
      );
      state.levelFive.currentFlagIndex = cursor;
      fromPoint = toPoint;
      render();
    }

    state.levelFive.moving = false;
    state.levelFive.ready = true;
    state.levelFive.animationFrame = 0;
    state.levelFive.spriteFrame = 0;
    render();
  }

  async function returnHomeFromLevelFive() {
    if (
      state.view !== "level-five" ||
      state.levelFive.moving ||
      state.levelFive.currentFlagIndex !== levelFiveData.flags.length - 1
    ) {
      return;
    }

    state.levelFive.moving = true;
    state.levelFive.ready = false;
    state.modalOpen = false;
    render();

    await animatePath(
      levelFiveData.flags[levelFiveData.flags.length - 1],
      levelFiveData.home,
      (position) => {
        state.levelFive.player = position;
      },
      (direction) => {
        state.levelFive.direction = direction;
      },
      makeTickBridge(state.levelFive),
      placeLevelFivePlayer
    );

    state.levelFive.moving = false;
    state.levelFive.currentFlagIndex = -1;
    state.levelFive.ready = false;
    state.levelFive.animationFrame = 0;
    state.levelFive.spriteFrame = 0;
    state.view = "world";
    state.activeSublevel = null;
    state.selectedIndex = 5;
    render();
  }

  async function enterLevelEight() {
    state.view = "level-eight";
    state.activeSublevel = "level-eight";
    state.levelEight.moving = true;
    state.levelEight.ready = false;
    state.levelEight.currentFlagIndex = -1;
    state.levelEight.player = { x: levelEightData.start.x, y: levelEightData.start.y };
    state.modalOpen = false;
    render();
    openLevelIntroModal("level-eight");

    const firstFlag = levelEightData.flags[0];
    await animatePath(
      levelEightData.start,
      firstFlag,
      (position) => {
        state.levelEight.player = position;
      },
      (direction) => {
        state.levelEight.direction = direction;
      },
      makeTickBridge(state.levelEight),
      placeLevelEightPlayer
    );

    state.levelEight.moving = false;
    state.levelEight.ready = true;
    state.levelEight.currentFlagIndex = 0;
    state.levelEight.animationFrame = 0;
    state.levelEight.spriteFrame = 0;
    render();
  }

  async function moveLevelEightTo(targetIndex) {
    if (
      state.view !== "level-eight" ||
      state.levelEight.moving ||
      targetIndex < 0 ||
      targetIndex > levelEightData.flags.length
    ) {
      return;
    }

    if (targetIndex <= state.levelEight.currentFlagIndex) {
      return;
    }

    state.levelEight.moving = true;
    state.levelEight.ready = false;
    state.modalOpen = false;
    render();

    let fromPoint =
      state.levelEight.currentFlagIndex >= 0
        ? levelEightData.flags[state.levelEight.currentFlagIndex]
        : levelEightData.start;

    for (let cursor = state.levelEight.currentFlagIndex + 1; cursor <= targetIndex; cursor += 1) {
      const toPoint = levelEightData.flags[cursor];
      await animatePath(
        fromPoint,
        toPoint,
        (position) => {
          state.levelEight.player = position;
        },
        (direction) => {
          state.levelEight.direction = direction;
        },
        makeTickBridge(state.levelEight),
        placeLevelEightPlayer
      );
      state.levelEight.currentFlagIndex = cursor;
      fromPoint = toPoint;
      render();
    }

    state.levelEight.moving = false;
    state.levelEight.ready = true;
    state.levelEight.animationFrame = 0;
    state.levelEight.spriteFrame = 0;
    render();
  }

  async function returnHomeFromLevelEight() {
    if (
      state.view !== "level-eight" ||
      state.levelEight.moving ||
      state.levelEight.currentFlagIndex !== levelEightData.flags.length - 1
    ) {
      return;
    }

    state.levelEight.moving = true;
    state.levelEight.ready = false;
    state.modalOpen = false;
    render();

    await animatePath(
      levelEightData.flags[levelEightData.flags.length - 1],
      levelEightData.home,
      (position) => {
        state.levelEight.player = position;
      },
      (direction) => {
        state.levelEight.direction = direction;
      },
      makeTickBridge(state.levelEight),
      placeLevelEightPlayer
    );

    state.levelEight.moving = false;
    state.levelEight.currentFlagIndex = -1;
    state.levelEight.ready = false;
    state.levelEight.animationFrame = 0;
    state.levelEight.spriteFrame = 0;
    state.view = "world";
    state.activeSublevel = null;
    state.selectedIndex = 7;
    render();
  }

  async function enterLevelGlobal() {
    state.view = "level-global";
    state.activeSublevel = "level-global";
    state.levelGlobal.moving = true;
    state.levelGlobal.ready = false;
    state.levelGlobal.currentFlagIndex = -1;
    state.levelGlobal.player = { x: levelGlobalData.start.x, y: levelGlobalData.start.y };
    state.modalOpen = false;
    render();
    openLevelIntroModal("level-global");

    const firstFlag = levelGlobalData.flags[0];
    await animatePath(
      levelGlobalData.start,
      firstFlag,
      (position) => {
        state.levelGlobal.player = position;
      },
      (direction) => {
        state.levelGlobal.direction = direction;
      },
      makeTickBridge(state.levelGlobal),
      placeLevelGlobalPlayer
    );

    state.levelGlobal.moving = false;
    state.levelGlobal.ready = true;
    state.levelGlobal.currentFlagIndex = 0;
    state.levelGlobal.animationFrame = 0;
    state.levelGlobal.spriteFrame = 0;
    render();
  }

  async function moveLevelGlobalTo(targetIndex) {
    if (
      state.view !== "level-global" ||
      state.levelGlobal.moving ||
      targetIndex < 0 ||
      targetIndex > levelGlobalData.flags.length
    ) {
      return;
    }

    if (targetIndex <= state.levelGlobal.currentFlagIndex) {
      return;
    }

    state.levelGlobal.moving = true;
    state.levelGlobal.ready = false;
    state.modalOpen = false;
    render();

    let fromPoint =
      state.levelGlobal.currentFlagIndex >= 0
        ? levelGlobalData.flags[state.levelGlobal.currentFlagIndex]
        : levelGlobalData.start;

    for (let cursor = state.levelGlobal.currentFlagIndex + 1; cursor <= targetIndex; cursor += 1) {
      const toPoint = levelGlobalData.flags[cursor];
      await animatePath(
        fromPoint,
        toPoint,
        (position) => {
          state.levelGlobal.player = position;
        },
        (direction) => {
          state.levelGlobal.direction = direction;
        },
        makeTickBridge(state.levelGlobal),
        placeLevelGlobalPlayer
      );
      state.levelGlobal.currentFlagIndex = cursor;
      fromPoint = toPoint;
      render();
    }

    state.levelGlobal.moving = false;
    state.levelGlobal.ready = true;
    state.levelGlobal.animationFrame = 0;
    state.levelGlobal.spriteFrame = 0;
    render();
  }

  async function returnHomeFromLevelGlobal() {
    if (
      state.view !== "level-global" ||
      state.levelGlobal.moving ||
      state.levelGlobal.currentFlagIndex !== levelGlobalData.flags.length - 1
    ) {
      return;
    }

    state.levelGlobal.moving = true;
    state.levelGlobal.ready = false;
    state.modalOpen = false;
    render();

    await animatePath(
      levelGlobalData.flags[levelGlobalData.flags.length - 1],
      levelGlobalData.home,
      (position) => {
        state.levelGlobal.player = position;
      },
      (direction) => {
        state.levelGlobal.direction = direction;
      },
      makeTickBridge(state.levelGlobal),
      placeLevelGlobalPlayer
    );

    state.levelGlobal.moving = false;
    state.levelGlobal.currentFlagIndex = -1;
    state.levelGlobal.ready = false;
    state.levelGlobal.animationFrame = 0;
    state.levelGlobal.spriteFrame = 0;
    state.view = "world";
    state.activeSublevel = null;
    state.selectedIndex = 8;
    render();
  }

  async function enterLevelSix() {
    state.view = "level-six";
    state.activeSublevel = "level-six";
    state.modalOpen = false;
    state.levelSix.mode = "hub";
    state.levelSix.moving = true;
    state.levelSix.ready = false;
    state.levelSix.currentTarget = null;
    state.levelSix.player = { x: levelSixData.start.x, y: levelSixData.start.y };
    render();
    openLevelIntroModal("level-six");

    await animatePath(
      levelSixData.start,
      levelSixData.hubStop,
      (position) => {
        state.levelSix.player = position;
      },
      (direction) => {
        state.levelSix.direction = direction;
      },
      makeTickBridge(state.levelSix),
      placeLevelSixPlayer
    );

    state.levelSix.moving = false;
    state.levelSix.ready = true;
    state.levelSix.animationFrame = 0;
    state.levelSix.spriteFrame = 0;
    render();
  }

  function enterLevelSixMuseum() {
    state.view = "level-six-museum";
    state.activeSublevel = "level-six";
    state.modalOpen = false;
    state.levelSix.mode = "museum";
    state.levelSixMuseum.moving = false;
    state.levelSixMuseum.currentFigureIndex = -1;
    state.levelSixMuseum.player = {
      x: levelSixMuseumData.start.x,
      y: levelSixMuseumData.start.y
    };
    render();
  }

  function enterLevelSixVenues() {
    state.view = "level-six-venues";
    state.activeSublevel = "level-six";
    state.modalOpen = false;
    state.levelSix.mode = "venues";
    state.levelSixVenues.moving = false;
    state.levelSixVenues.currentItemIndex = -1;
    state.levelSixVenues.currentTarget = null;
    state.levelSixVenues.player = {
      x: levelSixVenuesData.start.x,
      y: levelSixVenuesData.start.y
    };
    render();
  }

  function returnToLevelSixHub(fromPoint = null) {
    state.view = "level-six";
    state.activeSublevel = "level-six";
    state.modalOpen = false;
    state.levelSix.mode = "hub";
    state.levelSix.ready = true;
    state.levelSix.moving = false;
    state.levelSix.currentTarget = fromPoint;
    state.levelSixVenues.moving = false;
    state.levelSixVenues.currentTarget = null;
    state.levelSixVenues.currentItemIndex = -1;

    if (fromPoint === "museum") {
      state.levelSix.player = { x: levelSixData.museumStop.x, y: levelSixData.museumStop.y };
    } else if (fromPoint === "venues") {
      state.levelSix.player = { x: levelSixData.venuesStop.x, y: levelSixData.venuesStop.y };
    } else if (fromPoint === "world") {
      state.levelSix.player = { x: levelSixData.worldReturn.x, y: levelSixData.worldReturn.y };
    } else {
      state.levelSix.player = { x: levelSixData.hubStop.x, y: levelSixData.hubStop.y };
      state.levelSix.currentTarget = null;
    }

    render();
  }

  async function moveLevelSixTo(target) {
    if (state.view !== "level-six" || state.levelSix.moving) {
      return;
    }

    const targetPoint =
      target === "museum"
        ? levelSixData.museumStop
        : target === "venues"
          ? levelSixData.venuesStop
          : target === "world"
            ? levelSixData.worldReturn
          : null;

    if (!targetPoint) {
      return;
    }

    const fromPoint = {
      x: state.levelSix.player.x,
      y: state.levelSix.player.y
    };
    const anchor = state.levelSix.currentTarget || "hub";
    const routePoints = getLevelSixRoute(anchor, target, fromPoint);

    state.levelSix.moving = true;
    state.levelSix.ready = false;
    state.levelSix.currentTarget = null;
    state.modalOpen = false;
    render();

    await animateRoute(
      routePoints,
      (position) => {
        state.levelSix.player = position;
      },
      (direction) => {
        state.levelSix.direction = direction;
      },
      makeTickBridge(state.levelSix),
      placeLevelSixPlayer
    );

    state.levelSix.moving = false;
    state.levelSix.ready = true;
    state.levelSix.currentTarget = target;
    state.levelSix.animationFrame = 0;
    state.levelSix.spriteFrame = 0;
    render();
  }

  async function moveLevelSixMuseumTo(targetIndex) {
    if (
      state.view !== "level-six-museum" ||
      state.levelSixMuseum.moving ||
      targetIndex < 0 ||
      targetIndex >= levelSixMuseumData.figures.length
    ) {
      return;
    }

    state.levelSixMuseum.moving = true;
    state.levelSixMuseum.currentTarget = null;
    state.modalOpen = false;
    render();

    const figure = levelSixMuseumData.figures[targetIndex];
    const fromPoint =
      state.levelSixMuseum.currentFigureIndex >= 0
        ? {
            x: state.levelSixMuseum.player.x,
            y: state.levelSixMuseum.player.y
          }
        : levelSixMuseumData.start;

    await animatePath(
      fromPoint,
      { x: figure.stopX, y: figure.stopY },
      (position) => {
        state.levelSixMuseum.player = position;
      },
      (direction) => {
        state.levelSixMuseum.direction = direction;
      },
      makeTickBridge(state.levelSixMuseum),
      placeLevelSixMuseumPlayer
    );

    state.levelSixMuseum.moving = false;
    state.levelSixMuseum.currentFigureIndex = targetIndex;
    state.levelSixMuseum.animationFrame = 0;
    state.levelSixMuseum.spriteFrame = 0;
    render();
    openMuseumFigureModal(figure);
  }

  async function moveLevelSixMuseumToExit() {
    if (state.view !== "level-six-museum" || state.levelSixMuseum.moving) {
      return;
    }

    state.levelSixMuseum.moving = true;
    state.levelSixMuseum.currentTarget = null;
    state.levelSixMuseum.currentFigureIndex = -1;
    state.modalOpen = false;
    render();

    const fromPoint = {
      x: state.levelSixMuseum.player.x,
      y: state.levelSixMuseum.player.y
    };

    await animatePath(
      fromPoint,
      levelSixMuseumData.exit,
      (position) => {
        state.levelSixMuseum.player = position;
      },
      (direction) => {
        state.levelSixMuseum.direction = direction;
      },
      makeTickBridge(state.levelSixMuseum),
      placeLevelSixMuseumPlayer
    );

    state.levelSixMuseum.moving = false;
    state.levelSixMuseum.currentTarget = "return";
    state.levelSixMuseum.animationFrame = 0;
    state.levelSixMuseum.spriteFrame = 0;
    render();
  }

  async function moveLevelSixVenuesTo(targetIndex) {
    if (
      state.view !== "level-six-venues" ||
      state.levelSixVenues.moving ||
      targetIndex < 0 ||
      targetIndex >= levelSixVenuesData.items.length
    ) {
      return;
    }

    const previousIndex = state.levelSixVenues.currentItemIndex;
    const previousTarget = state.levelSixVenues.currentTarget;
    const fromPoint = {
      x: state.levelSixVenues.player.x,
      y: state.levelSixVenues.player.y
    };
    const routePoints = getLevelSixVenuesRouteToItem(
      fromPoint,
      previousIndex,
      previousTarget,
      targetIndex
    );

    state.levelSixVenues.moving = true;
    state.levelSixVenues.currentTarget = null;
    state.modalOpen = false;
    render();

    const item = levelSixVenuesData.items[targetIndex];
    await animateRoute(
      routePoints,
      (position) => {
        state.levelSixVenues.player = position;
      },
      (direction) => {
        state.levelSixVenues.direction = direction;
      },
      makeTickBridge(state.levelSixVenues),
      placeLevelSixVenuesPlayer
    );

    state.levelSixVenues.moving = false;
    state.levelSixVenues.currentItemIndex = targetIndex;
    state.levelSixVenues.currentTarget = null;
    state.levelSixVenues.animationFrame = 0;
    state.levelSixVenues.spriteFrame = 0;
    render();
    openLevelSixVenuesModal(item);
  }

  async function moveLevelSixVenuesToExit() {
    if (state.view !== "level-six-venues" || state.levelSixVenues.moving) {
      return;
    }

    const previousIndex = state.levelSixVenues.currentItemIndex;
    const fromPoint = {
      x: state.levelSixVenues.player.x,
      y: state.levelSixVenues.player.y
    };
    const routePoints = getLevelSixVenuesRouteToExit(fromPoint, previousIndex);

    state.levelSixVenues.moving = true;
    state.levelSixVenues.currentTarget = null;
    state.levelSixVenues.currentItemIndex = -1;
    state.modalOpen = false;
    render();

    await animateRoute(
      routePoints,
      (position) => {
        state.levelSixVenues.player = position;
      },
      (direction) => {
        state.levelSixVenues.direction = direction;
      },
      makeTickBridge(state.levelSixVenues),
      placeLevelSixVenuesPlayer
    );

    state.levelSixVenues.moving = false;
    state.levelSixVenues.currentTarget = "return";
    state.levelSixVenues.animationFrame = 0;
    state.levelSixVenues.spriteFrame = 0;
    render();
  }

  function returnHomeFromLevelSix() {
    state.view = "world";
    state.activeSublevel = null;
    state.modalOpen = false;
    state.selectedIndex = 6;
    state.levelSix.mode = "hub";
    state.levelSix.currentTarget = null;
    state.levelSix.player = { x: levelSixData.start.x, y: levelSixData.start.y };
    render();
  }

  async function returnHomeFromLevelOne() {
    if (
      state.view !== "level-one" ||
      state.levelOne.moving ||
      state.levelOne.currentFlagIndex !== levelOneData.flags.length - 1
    ) {
      return;
    }

    state.levelOne.moving = true;
    state.levelOne.ready = false;
    state.modalOpen = false;
    render();

    await animatePath(
      levelOneData.flags[levelOneData.flags.length - 1],
      levelOneData.home,
      (position) => {
        state.levelOne.player = position;
      },
      (direction) => {
        state.levelOne.direction = direction;
      },
      makeTickBridge(state.levelOne),
      placeLevelOnePlayer
    );

    state.levelOne.moving = false;
    state.levelOne.currentFlagIndex = -1;
    state.levelOne.ready = false;
    state.levelOne.animationFrame = 0;
    state.levelOne.spriteFrame = 0;
    state.view = "world";
    state.activeSublevel = null;
    state.selectedIndex = 1;
    render();
  }

  function buildWorldPins() {
    pinsLayer.innerHTML = "";
    levelList.innerHTML = "";

    levels.forEach((level, index) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "level-pin world-pin";
      pin.style.left = toPercentX(level.x);
      pin.style.top = toPercentY(level.y);
      pin.setAttribute("aria-label", `Level ${level.order}: ${level.title}`);
      pin.innerHTML = `
        <img src="${GAME_MAP.assets.flag}" alt="" class="flag-art">
        <span class="pin-badge">${level.order}</span>
        <span class="pin-label">${level.title}</span>
        <span class="pin-state"></span>
      `;
      pin.addEventListener("click", () => {
        if (state.view !== "world" || state.moving) {
          return;
        }
        state.selectedIndex = index;
        render();
        moveWorldTo(index);
      });

      pinsLayer.appendChild(pin);
      worldPins.push(pin);

      const listButton = document.createElement("button");
      listButton.type = "button";
      listButton.className = "level-list-item";
      listButton.innerHTML = `
        <span class="list-order">${level.order}</span>
        <span class="list-copy">
          <strong>${level.title}</strong>
          <small>${level.topic}</small>
        </span>
        <span class="list-state"></span>
      `;
      listButton.addEventListener("click", () => {
        if (state.view !== "world" || state.moving) {
          return;
        }
        state.selectedIndex = index;
        render();
        moveWorldTo(index);
      });

      levelList.appendChild(listButton);
      listButtons.push(listButton);
    });
  }

  function buildLevelOnePins() {
    levelOnePins.innerHTML = "";

    levelOneData.flags.forEach((flag, index) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "level-pin level-one-pin";
      pin.style.left = toScenePercentX(flag.x, levelOneData.width);
      pin.style.top = toScenePercentY(flag.y, levelOneData.height);
      pin.setAttribute("aria-label", `Flag ${flag.order}: ${flag.title}`);
      pin.innerHTML = `
        <img src="${flag.artSrc || GAME_MAP.assets.flag}" alt="" class="flag-art${flag.artSrc ? " portal-art" : ""}">
        <span class="pin-badge">${flag.order}</span>
        <span class="pin-label">${flag.title}</span>
        <span class="pin-state">Flag ${flag.order}</span>
      `;
      pin.addEventListener("click", () => {
        if (state.view !== "level-one") {
          return;
        }
        moveLevelOneTo(index);
      });
      levelOnePins.appendChild(pin);
      levelOneButtons.push(pin);
    });

    const homeButton = document.createElement("button");
    homeButton.type = "button";
    homeButton.className = "level-pin level-one-pin level-one-home-pin";
    homeButton.style.left = toScenePercentX(levelOneData.home.x, levelOneData.width);
    homeButton.style.top = toScenePercentY(levelOneData.home.y, levelOneData.height);
    homeButton.setAttribute("aria-label", "Return Home");
    homeButton.innerHTML = `
      <img src="${GAME_MAP.assets.portalBack}" alt="" class="flag-art portal-art">
      <span class="pin-badge">9</span>
      <span class="pin-label">Return Map</span>
      <span class="pin-state">Return</span>
    `;
    homeButton.addEventListener("click", returnHomeFromLevelOne);
    levelOnePins.appendChild(homeButton);
  }

  function buildLevelTwoPins() {
    levelTwoPins.innerHTML = "";

    levelTwoData.flags.forEach((flag, index) => {
      const artSrc = flag.artSrc || GAME_MAP.assets.flag;
      const artClass = artSrc === GAME_MAP.assets.portalBack ? "flag-art portal-art" : "flag-art";
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "level-pin level-two-pin";
      pin.style.left = toScenePercentX(flag.x, levelTwoData.width);
      pin.style.top = toScenePercentY(flag.y, levelTwoData.height);
      pin.setAttribute("aria-label", `Flag ${flag.order}: ${flag.title}`);
      pin.innerHTML = `
        <img src="${artSrc}" alt="" class="${artClass}">
        <span class="pin-badge">${flag.order}</span>
        <span class="pin-label">${flag.title}</span>
        <span class="pin-state">Flag ${flag.order}</span>
      `;
      pin.addEventListener("click", () => {
        if (state.view !== "level-two") {
          return;
        }
        moveLevelTwoTo(index);
      });
      levelTwoPins.appendChild(pin);
      levelTwoButtons.push(pin);
    });
  }

  function buildLevelThreePins() {
    levelThreePins.innerHTML = "";

    levelThreeData.flags.forEach((flag, index) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "level-pin level-three-pin";
      pin.style.left = toScenePercentX(flag.x, levelThreeData.width);
      pin.style.top = toScenePercentY(flag.y, levelThreeData.height);
      pin.setAttribute("aria-label", `Flag ${flag.order}: ${flag.title}`);
      pin.innerHTML = `
        <img src="${GAME_MAP.assets.flag}" alt="" class="flag-art">
        <span class="pin-badge">${flag.order}</span>
        <span class="pin-label">${flag.title}</span>
        <span class="pin-state">Flag ${flag.order}</span>
      `;
      pin.addEventListener("click", () => {
        if (state.view !== "level-three") {
          return;
        }
        moveLevelThreeTo(index);
      });
      levelThreePins.appendChild(pin);
      levelThreeButtons.push(pin);
    });

    const homeButton = document.createElement("button");
    homeButton.type = "button";
    homeButton.className = "level-pin level-three-pin level-three-home-pin";
    homeButton.style.left = toScenePercentX(levelThreeData.home.x, levelThreeData.width);
    homeButton.style.top = toScenePercentY(levelThreeData.home.y, levelThreeData.height);
    homeButton.setAttribute("aria-label", "Return Home");
    homeButton.innerHTML = `
      <img src="${GAME_MAP.assets.portalBack}" alt="" class="flag-art portal-art">
      <span class="pin-badge">7</span>
      <span class="pin-label">Return Map</span>
      <span class="pin-state">Return</span>
    `;
    homeButton.addEventListener("click", returnHomeFromLevelThree);
    levelThreePins.appendChild(homeButton);
  }

  function buildLevelFourPins() {
    levelFourPins.innerHTML = "";

    levelFourData.flags.forEach((flag, index) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "level-pin level-four-pin";
      pin.style.left = toScenePercentX(flag.x, levelFourData.width);
      pin.style.top = toScenePercentY(flag.y, levelFourData.height);
      pin.setAttribute("aria-label", `Flag ${flag.order}: ${flag.title}`);
      pin.innerHTML = `
        <img src="${GAME_MAP.assets.flag}" alt="" class="flag-art">
        <span class="pin-badge">${flag.order}</span>
        <span class="pin-label">${flag.title}</span>
        <span class="pin-state">Flag ${flag.order}</span>
      `;
      pin.addEventListener("click", () => {
        if (state.view !== "level-four") {
          return;
        }
        moveLevelFourTo(index);
      });
      levelFourPins.appendChild(pin);
      levelFourButtons.push(pin);
    });

    const homeButton = document.createElement("button");
    homeButton.type = "button";
    homeButton.className = "level-pin level-four-pin level-four-home-pin";
    homeButton.style.left = toScenePercentX(levelFourData.home.x, levelFourData.width);
    homeButton.style.top = toScenePercentY(levelFourData.home.y, levelFourData.height);
    homeButton.setAttribute("aria-label", "Return Home");
    homeButton.innerHTML = `
      <img src="${GAME_MAP.assets.portalBack}" alt="" class="flag-art portal-art">
      <span class="pin-badge">Back</span>
      <span class="pin-label">Whole Map</span>
      <span class="pin-state">Portal</span>
    `;
    homeButton.addEventListener("click", returnHomeFromLevelFour);
    levelFourPins.appendChild(homeButton);
  }

  function buildLevelFivePins() {
    levelFivePins.innerHTML = "";

    levelFiveData.flags.forEach((flag, index) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "level-pin level-five-pin";
      pin.style.left = toScenePercentX(flag.x, levelFiveData.width);
      pin.style.top = toScenePercentY(flag.y, levelFiveData.height);
      pin.setAttribute("aria-label", `Flag ${flag.order}: ${flag.title}`);
      pin.innerHTML = `
        <img src="${GAME_MAP.assets.flag}" alt="" class="flag-art">
        <span class="pin-badge">${flag.order}</span>
        <span class="pin-label">${flag.title}</span>
        <span class="pin-state">Flag ${flag.order}</span>
      `;
      pin.addEventListener("click", () => {
        if (state.view !== "level-five") {
          return;
        }
        moveLevelFiveTo(index);
      });
      levelFivePins.appendChild(pin);
      levelFiveButtons.push(pin);
    });

    const homeButton = document.createElement("button");
    homeButton.type = "button";
    homeButton.className = "level-pin level-five-pin level-five-home-pin";
    homeButton.style.left = toScenePercentX(levelFiveData.home.x, levelFiveData.width);
    homeButton.style.top = toScenePercentY(levelFiveData.home.y, levelFiveData.height);
    homeButton.setAttribute("aria-label", "Return Home");
    homeButton.innerHTML = `
      <img src="${GAME_MAP.assets.portalBack}" alt="" class="flag-art portal-art">
      <span class="pin-badge">9</span>
      <span class="pin-label">Return Map</span>
      <span class="pin-state">Return</span>
    `;
    homeButton.addEventListener("click", returnHomeFromLevelFive);
    levelFivePins.appendChild(homeButton);
  }

  function buildLevelEightPins() {
    levelEightPins.innerHTML = "";

    levelEightData.flags.forEach((flag, index) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "level-pin level-eight-pin";
      pin.style.left = toScenePercentX(flag.x, levelEightData.width);
      pin.style.top = toScenePercentY(flag.y, levelEightData.height);
      pin.setAttribute("aria-label", `Flag ${flag.order}: ${flag.title}`);
      pin.innerHTML = `
        <img src="${GAME_MAP.assets.flag}" alt="" class="flag-art">
        <span class="pin-badge">${flag.order}</span>
        <span class="pin-label">${flag.title}</span>
        <span class="pin-state">Flag ${flag.order}</span>
      `;
      pin.addEventListener("click", () => {
        if (state.view !== "level-eight") {
          return;
        }
        moveLevelEightTo(index);
      });
      levelEightPins.appendChild(pin);
      levelEightButtons.push(pin);
    });

    const homeButton = document.createElement("button");
    homeButton.type = "button";
    homeButton.className = "level-pin level-eight-pin level-eight-home-pin";
    homeButton.style.left = toScenePercentX(levelEightData.home.x, levelEightData.width);
    homeButton.style.top = toScenePercentY(levelEightData.home.y, levelEightData.height);
    homeButton.setAttribute("aria-label", "Return Home");
    homeButton.innerHTML = `
      <img src="${GAME_MAP.assets.portalBack}" alt="" class="flag-art portal-art">
      <span class="pin-badge">Back</span>
      <span class="pin-label">Return Map</span>
      <span class="pin-state">Return</span>
    `;
    homeButton.addEventListener("click", returnHomeFromLevelEight);
    levelEightPins.appendChild(homeButton);
  }

  function buildLevelGlobalPins() {
    levelGlobalPins.innerHTML = "";

    levelGlobalData.flags.forEach((flag, index) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "level-pin level-global-pin";
      pin.style.left = toScenePercentX(flag.x, levelGlobalData.width);
      pin.style.top = toScenePercentY(flag.y, levelGlobalData.height);
      pin.setAttribute("aria-label", `Flag ${flag.order}: ${flag.title}`);
      pin.innerHTML = `
        <img src="${GAME_MAP.assets.flag}" alt="" class="flag-art">
        <span class="pin-badge">${flag.order}</span>
        <span class="pin-label">${flag.title}</span>
        <span class="pin-state">Flag ${flag.order}</span>
      `;
      pin.addEventListener("click", () => {
        if (state.view !== "level-global") {
          return;
        }
        moveLevelGlobalTo(index);
      });
      levelGlobalPins.appendChild(pin);
      levelGlobalButtons.push(pin);
    });

    const homeButton = document.createElement("button");
    homeButton.type = "button";
    homeButton.className = "level-pin level-global-pin level-global-home-pin";
    homeButton.style.left = toScenePercentX(levelGlobalData.home.x, levelGlobalData.width);
    homeButton.style.top = toScenePercentY(levelGlobalData.home.y, levelGlobalData.height);
    homeButton.setAttribute("aria-label", "Return Home");
    homeButton.innerHTML = `
      <img src="${GAME_MAP.assets.portalBack}" alt="" class="flag-art portal-art">
      <span class="pin-badge">Back</span>
      <span class="pin-label">Whole Map</span>
      <span class="pin-state">Return</span>
    `;
    homeButton.addEventListener("click", returnHomeFromLevelGlobal);
    levelGlobalPins.appendChild(homeButton);
  }

  function buildLevelSixMuseumPins() {
    levelSixMuseumPins.innerHTML = "";

    levelSixMuseumData.figures.forEach((figure, index) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "museum-figure";
      pin.style.left = toScenePercentX(figure.x, levelSixMuseumData.width);
      pin.style.top = toScenePercentY(figure.y, levelSixMuseumData.height);
      pin.setAttribute("aria-label", figure.name);
      pin.innerHTML = `
        <img src="${figure.image}" alt="" class="museum-bust-art">
        <span class="pin-label museum-figure-label">${figure.name}</span>
      `;
      pin.addEventListener("click", () => {
        moveLevelSixMuseumTo(index);
      });
      levelSixMuseumPins.appendChild(pin);
      levelSixMuseumButtons.push(pin);
    });
  }

  function buildLevelSixVenuesPins() {
    levelSixVenuesPins.innerHTML = "";

    levelSixVenuesData.items.forEach((item, index) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = `library-item library-item-${item.kind}`;
      pin.style.left = toScenePercentX(item.x, levelSixVenuesData.width);
      pin.style.top = toScenePercentY(item.y, levelSixVenuesData.height);
      pin.setAttribute("aria-label", item.title);
      pin.innerHTML = `
        <img
          src="${item.kind === "book" ? GAME_MAP.assets.ancientBook : GAME_MAP.assets.playerVideo}"
          alt=""
          class="library-item-art"
        >
        <span class="pin-badge">${item.kind === "book" ? item.order : item.order - 5}</span>
        <span class="pin-label">${item.title}</span>
        <span class="pin-state"></span>
      `;
      pin.addEventListener("click", () => {
        moveLevelSixVenuesTo(index);
      });
      levelSixVenuesPins.appendChild(pin);
      levelSixVenuesButtons.push(pin);
    });
  }

  prevButton.addEventListener("click", () => moveWorldTo(state.currentIndex - 1));
  nextButton.addEventListener("click", () => moveWorldTo(state.currentIndex + 1));
  resetButton.addEventListener("click", () => moveWorldTo(0));

  travelSceneButton.addEventListener("click", () => {
    const target = travelSceneButton.dataset.target;
    if (target === "level-zero") {
      enterLevelZero();
    } else if (target === "level-one") {
      enterLevelOne();
    } else if (target === "level-two") {
      enterLevelTwo();
    } else if (target === "level-three") {
      enterLevelThree();
    } else if (target === "level-four") {
      enterLevelFour();
    } else if (target === "level-five") {
      enterLevelFive();
    } else if (target === "level-eight") {
      enterLevelEight();
    } else if (target === "level-global") {
      enterLevelGlobal();
    } else if (target === "level-six") {
      enterLevelSix();
    }
  });

  levelZeroShow.addEventListener("click", () => {
    openLessonModal(
      {
        title: LEVEL_ZERO_MODAL.title,
        media: LEVEL_ZERO_MODAL.media,
        bodyIntro: LEVEL_ZERO_MODAL.bodyIntro,
        process: LEVEL_ZERO_MODAL.process,
        bullets: LEVEL_ZERO_MODAL.bullets,
        quote: LEVEL_ZERO_MODAL.quote,
        project: "AI belongs to Computer Science",
        searchTerms: ["computational thinking", "patterns", "decision systems"],
        code: "Input -> Processing -> Learning -> Decision -> Output",
        steps: [
          "Receive information.",
          "Process the information.",
          "Learn patterns.",
          "Make a decision.",
          "Generate an output."
        ],
        story:
          "Flag 0 opens the first principle: AI is built through computing, data, and structured decision making."
      },
      "Level 0 Notes"
    );
  });

  levelZeroExit.addEventListener("click", exitLevelZero);

  levelOneShow.addEventListener("click", () => {
    const flag = levelOneData.flags[state.levelOne.currentFlagIndex];
    if (!flag) {
      return;
    }
    openLessonModal(flag, `Flag ${flag.order}`);
  });

  levelTwoShow.addEventListener("click", () => {
    const flag = levelTwoData.flags[state.levelTwo.currentFlagIndex];
    if (!flag) {
      return;
    }
    openLessonModal(flag, `Flag ${flag.order}`);
  });

  levelThreeShow.addEventListener("click", () => {
    const flag = levelThreeData.flags[state.levelThree.currentFlagIndex];
    if (!flag) {
      return;
    }
    openLessonModal(flag, `Flag ${flag.order}`);
  });

  levelFourShow.addEventListener("click", () => {
    const flag = levelFourData.flags[state.levelFour.currentFlagIndex];
    if (!flag) {
      return;
    }
    openLessonModal(flag, `Flag ${flag.order}`);
  });

  levelFiveShow.addEventListener("click", () => {
    const flag = levelFiveData.flags[state.levelFive.currentFlagIndex];
    if (!flag) {
      return;
    }
    openLessonModal(flag, `Flag ${flag.order}`);
  });

  levelEightShow.addEventListener("click", () => {
    const flag = levelEightData.flags[state.levelEight.currentFlagIndex];
    if (!flag) {
      return;
    }
    openLessonModal(flag, `Flag ${flag.order}`);
  });

  levelGlobalShow.addEventListener("click", () => {
    const flag = levelGlobalData.flags[state.levelGlobal.currentFlagIndex];
    if (!flag) {
      return;
    }
    openLessonModal(flag, `Flag ${flag.order}`);
  });

  levelSixMuseumEntry.addEventListener("click", () => moveLevelSixTo("museum"));
  levelSixVenuesEntry.addEventListener("click", () => moveLevelSixTo("venues"));
  levelSixEnterButton.addEventListener("click", () => {
    if (state.levelSix.currentTarget === "museum") {
      enterLevelSixMuseum();
    } else if (state.levelSix.currentTarget === "venues") {
      enterLevelSixVenues();
    } else if (state.levelSix.currentTarget === "world") {
      returnHomeFromLevelSix();
    }
  });
  levelSixWorldReturn.addEventListener("click", () => moveLevelSixTo("world"));
  levelSixMuseumReturn.addEventListener("click", moveLevelSixMuseumToExit);
  levelSixMuseumExitButton.addEventListener("click", () => returnToLevelSixHub("museum"));
  levelSixVenuesBack.addEventListener("click", moveLevelSixVenuesToExit);
  levelSixVenuesExitButton.addEventListener("click", () => returnToLevelSixHub("venues"));

  closeLessonModal.addEventListener("click", closeLessonModalHandler);
  lessonModal.addEventListener("click", (event) => {
    if (event.target === lessonModal) {
      closeLessonModalHandler();
    }
  });
  tutorialReopen.addEventListener("click", openWelcomeTutorial);

  buildWorldPins();
  buildLevelOnePins();
  buildLevelTwoPins();
  buildLevelThreePins();
  buildLevelFourPins();
  buildLevelFivePins();
  buildLevelEightPins();
  buildLevelGlobalPins();
  buildLevelSixMuseumPins();
  buildLevelSixVenuesPins();
  positionLevelSixHubElements();
  render();
  openWelcomeTutorial();
})();
