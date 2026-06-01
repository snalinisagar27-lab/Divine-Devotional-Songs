/* ==========================================================================
   SPOTIFY DEVOTIONAL PLAYER - CORE ENGINE
   ========================================================================== */

// --- 1. TRACK DATABASE (10 Local .mp4 Devotional Video Files) ---
const TRACK_DATABASE = [
    {
        id: "aigiri-nandini",
        title: "Aigiri Nandini (Mahishasura Mardini Stotram)",
        artist: "Rajalakshmee Sanjay",
        album: "Divine Chantings",
        filename: "Aigiri Nandini With Lyrics Mahishasura Mardini Stotram For Spiritual Growth Rajalakshmee Sanjay [get.gt].mp4",
        category: "stotram",
        themeColor: "191, 54, 12", // Deep Red/Orange HSL equivalent
        themeColorRGB: "191, 54, 12",
        coverUrl: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=400&q=80",
        lyrics: [
            { time: 0, text: "Aigiri Nandini Nanditha Medhini" },
            { time: 4, text: "Viswa Vinodhini Nandinuthe" },
            { time: 8, text: "Girivara Vindhya Sirodhini Vasini" },
            { time: 12, text: "Vishnu Vilasini Jishnunuthe" },
            { time: 16, text: "Bhagavathi Hey Sithi Kanda Kudumbini" },
            { time: 20, text: "Bhoori Kudumbini Bhoori Kruthe" },
            { time: 24, text: "Jaya Jaya Hey Mahishasura Mardini" },
            { time: 28, text: "Ramya Kapardini Saila Suthe" },
            { time: 33, text: "Suravara Varshini Durdhara Dharshini" },
            { time: 38, text: "Durmukha Marshini Harsharuthe" },
            { time: 42, text: "Tribhuvana Poshini Sankara Toshini" },
            { time: 47, text: "Kilbisha Moshini Ghosharuthe" },
            { time: 51, text: "Dhanuja Niarjini Diya Sitha Ranjini" },
            { time: 56, text: "Nayana Suranjini Kalaruthe" },
            { time: 60, text: "Jaya Jaya Hey Mahishasura Mardini" },
            { time: 64, text: "Ramya Kapardini Saila Suthe" }
        ]
    },
    {
        id: "gangai-amman",
        title: "Gangai Amman (Official HD Song)",
        artist: "Mking",
        album: "Gangai Amman Utsavam",
        filename: "GangaiAmman offIcial HD Mking full video song [get.gt].mp4",
        category: "amman",
        themeColor: "46, 125, 50", // Divine Green
        themeColorRGB: "46, 125, 50",
        coverUrl: "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=400&q=80",
        lyrics: [
            { time: 0, text: "Gangai Amman Thiru Porri..." },
            { time: 6, text: "Arultharum Thaye Gangai Ammanee" },
            { time: 12, text: "Mangala Roobini Karunai Kadalee" },
            { time: 19, text: "Engalai Kaakkum Parashakthi Neeye" },
            { time: 26, text: "Soolam Tharitha Gangai Deviye" },
            { time: 33, text: "Saranam Saranam Gangai Maatha" },
            { time: 40, text: "Arulmigu Devi Gangai Amman Thiruvaadi Saranam!" }
        ]
    },
    {
        id: "lreswari-jukebox",
        title: "Amman Jukebox (Musical Hits)",
        artist: "L. R. Eswari",
        album: "Bhakthi Jukebox Classics",
        filename: "LREswari Musical Hits - Amman - JUKEBOX - BHAKTHI [get.gt].mp4",
        category: "amman",
        themeColor: "194, 24, 91", // Magenta/Pink
        themeColorRGB: "194, 24, 91",
        coverUrl: "https://images.unsplash.com/photo-1561361513-2d000a50f0db?auto=format&fit=crop&w=400&q=80",
        lyrics: [
            { time: 0, text: "L.R. Eswari Amman Devotional Hits Jukebox" },
            { time: 8, text: "Chellatha Karumariamma Engal Chella Mariamma" },
            { time: 16, text: "Muthu Muthu Mariyamma Engal Devi Mariyamma" },
            { time: 24, text: "Soolam Pidithavalai Kantharia Mariyamma" },
            { time: 32, text: "Karpoora Nayagiye Kanagavalli Deviye" },
            { time: 42, text: "Bhakthi Kadalil Moozhgi Arul Peruvom!" }
        ]
    },
    {
        id: "oru-thaali",
        title: "Oru Thaali Varam Kaeta Vandhen",
        artist: "K. S. Chithra",
        album: "Aadi Velli Devi Hits",
        filename: "Oru Thaali 4K Video Song 51 ஒர தல வரம கடட வநதன K S Chithra Amman Song [get.gt].mp4",
        category: "amman",
        themeColor: "255, 179, 0", // Golden Yellow
        themeColorRGB: "255, 179, 0",
        coverUrl: "https://images.unsplash.com/photo-1610116306796-6ebd3051c3d8?auto=format&fit=crop&w=400&q=80",
        lyrics: [
            { time: 0, text: "Oru Thaali Varam Kaeta Vandhen Thaye..." },
            { time: 8, text: "Amman Padal K.S. Chithra Kuralil" },
            { time: 16, text: "Mutharam Pooritha Karunai Mugame" },
            { time: 24, text: "Mangala Deepam Konda Kovil Thaye" },
            { time: 32, text: "Engal Thalaivan Varam Arulum Deviye" },
            { time: 40, text: "Karpagame Kanagavalliye Saranam Saranam!" }
        ]
    },
    {
        id: "shiv-tandav",
        title: "Shiv Tandav Stotram (Shankar Mahadevan)",
        artist: "Shankar Mahadevan",
        album: "Ravan Rachit Stotram",
        filename: "Shiv Tandav Stotram Shankar Mahadevan रवण रचत शव तडव सततर Shiv Bhajan New Shiv Song [get.gt].mp4",
        category: "shiva",
        themeColor: "13, 71, 161", // Ocean/Royal Blue
        themeColorRGB: "13, 71, 161",
        coverUrl: "https://images.unsplash.com/photo-1608976478549-34b8c9d4fffc?auto=format&fit=crop&w=400&q=80",
        lyrics: [
            { time: 0, text: "Jata tavee galajjala pravaha pavithasthale" },
            { time: 5, text: "Gale avalambya lambitham bhujanga thunga malikam" },
            { time: 10, text: "Damad damad damad daman ninadavadamarvayam" },
            { time: 15, text: "Chakara chandathandavam thanothu na shivah shivam" },
            { time: 20, text: "Jata kata hasambhrama bhramannilimpani jharee" },
            { time: 25, text: "Vilola veechi vallari viraja mana moordhani" },
            { time: 30, text: "Dhagad dhagad dhagajjvalal lalata patta pavake" },
            { time: 35, text: "Kishora chandra shekhare ratih prathikshanam mama" }
        ]
    },
    {
        id: "ye-saamy-varuthu",
        title: "Ye Saamy Varuthu (Udan Pirappu)",
        artist: "Ilaiyaraaja (Composer)",
        album: "Classic Tamil Hits",
        filename: "Ye Saamy Varuthu - HD Video Song ஏ சம வரத சம வரத Udan Pirappu Sathyaraj Ilaiyaraaja [get.gt].mp4",
        category: "shiva",
        themeColor: "216, 67, 21", // Deep Saffron Red
        themeColorRGB: "216, 67, 21",
        coverUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=400&q=80",
        lyrics: [
            { time: 0, text: "Aadi Varum Saamy Varuthu..." },
            { time: 6, text: "Thappu Adadi Senga Thappu Adadi" },
            { time: 12, text: "Veera Badhran Aattam Paarungadi" },
            { time: 18, text: "Ye Saamy Varuthu Veera Varuthu" },
            { time: 24, text: "Gramathu Deivathin Magimai Parungal" },
            { time: 30, text: "Sathyaraj Nadipil Ilaiyaraaja Isaiyil!" }
        ]
    },
    {
        id: "kundreri-nindravane",
        title: "Kundreri Nindravane (குன்றேறி நின்றவனே)",
        artist: "Murugan Devotional 2025",
        album: "Kandha Sashti Hits",
        filename: "கனறற நனறவன கமர Kundreri Nindravane New Tamil Murugan Song 2025 4K [get.gt].mp4",
        category: "murugan",
        themeColor: "230, 81, 0", // Bright Murugan Saffron Orange
        themeColorRGB: "230, 81, 0",
        coverUrl: "https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?auto=format&fit=crop&w=400&q=80",
        lyrics: [
            { time: 0, text: "Kundreri Nindravane Kumaraa Vadivela..." },
            { time: 7, text: "Muruga Karthikeya Vadivela Saranam" },
            { time: 14, text: "Kandha Kadamba Kadhirvelavanee" },
            { time: 21, text: "Arupadai Veedu Konda Singara Murugan" },
            { time: 28, text: "Mayilvahana Marainayaga Saravanabhava" },
            { time: 35, text: "Engal Thuyaram Theerkkum Murugesa Potri!" }
        ]
    },
    {
        id: "santhnam-manakkuthu",
        title: "Santhanam Manakkuthu (சந்தனம் மணக்குது)",
        artist: "T. M. Soundararajan & Seerkazhi Govindarajan",
        album: "Golden Classic Devotional",
        filename: "சநதனம மணககத Santhnam Manakkuthu TMSoundararajan Serkazhi Govindarajan Hit Song HD [get.gt].mp4",
        category: "classics",
        themeColor: "245, 127, 23", // Saffron Yellow
        themeColorRGB: "245, 127, 23",
        coverUrl: "https://images.unsplash.com/photo-1597589827317-4c6d6e0a90bd?auto=format&fit=crop&w=400&q=80",
        lyrics: [
            { time: 0, text: "Santhanam Manakkuthu Saffron Jolidhuthu..." },
            { time: 8, text: "TMS matrum Serkazhi Govindarajan Hit Duet" },
            { time: 16, text: "Arul Tharum Thirupathi Deiveega Vaasam" },
            { time: 24, text: "Santhanam Manakkuthu Santhosham Tharuguthu" },
            { time: 32, text: "Deva Nayaga Paramasiva Karunya Kural" },
            { time: 40, text: "Jaya Jaya Thirupathi Venkatesa Saranam!" }
        ]
    },
    {
        id: "maruvathoor-108",
        title: "Maruvathoor Aadhiparasakthi 108 Pottri",
        artist: "Aadhiparasakthi Devotees",
        album: "Aadi Pooram Special Chantings",
        filename: "மரவததர ஆதபரசகத 108 பறற Maruvathoor Aadhiparasakthi 108 Pottri Aadi PooramAadi Maasam [get.gt].mp4",
        category: "amman",
        themeColor: "173, 20, 87", // Deep Magenta Pink
        themeColorRGB: "173, 20, 87",
        coverUrl: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=400&q=80",
        lyrics: [
            { time: 0, text: "Om Melmaruvathoor Aadhiparasakthiye Potri" },
            { time: 6, text: "108 Potri Potri Ennum Thirunamam Chantings" },
            { time: 12, text: "Om Sakthi Om Sakthi Parasakthi Potri" },
            { time: 18, text: "Melmaruvathoor Amma Engal Karunai Deivame Potri" },
            { time: 24, text: "Karpom Saranam Adhaivom Deviye Potri" },
            { time: 30, text: "Aadi Pooram Thiru Vizha Potri Potri!" }
        ]
    },
    {
        id: "maruvathoor-om-sakthi",
        title: "Maruvathoor Om Sakthi (மகமாயி கருமாரி)",
        artist: "K. S. Chithra & Deva",
        album: "Melmaruvathoor Divine Hits",
        filename: "மரவததர ஓம சகத மகமய கரமர HD KSChithra Deva Nalaini Tamil Amman Hit Paadal [get.gt].mp4",
        category: "amman",
        themeColor: "136, 14, 79", // Dark Maroon Red
        themeColorRGB: "136, 14, 79",
        coverUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80",
        lyrics: [
            { time: 0, text: "Maruvathoor Om Sakthi Magamaayi Karumaari..." },
            { time: 7, text: "Deva Nalaini Isaiyil K.S. Chithra Kural" },
            { time: 14, text: "Om Sakthi Thaye Engal Thiru Melmaruvathoor" },
            { time: 21, text: "Soolam Piditha Magamayi Karumari Deviye" },
            { time: 28, text: "Maruvathoor Aalayathil Oliyaagum Deepame" },
            { time: 35, text: "Arul tharum Om Sakthi Deivame Saranam!" }
        ]
    }
];

// --- 2. STATE MANAGER ---
const STATE = {
    currentTrackIndex: null,
    isPlaying: false,
    isShuffle: false,
    isRepeat: "off", // off | track | queue
    isVideoMode: false, // Hidden video playing under player vs Canvas view active
    volume: 0.7,
    isMuted: false,
    likedTracks: [], // Saved IDs
    customPlaylists: {}, // name -> list of track IDs
    currentQueue: [], // list of database indices
    queuePointer: 0, // track current progress in queue list
    historyStack: [], // Switchable views history tracking
    historyPointer: -1,
    activeView: "home", // home | search | liked | playlist-detail | video-canvas | lyrics
    currentPlaylistContext: null, // Holds detail view context: { id, name, type, tracks }
    lastVolume: 0.7
};

// --- 3. DOM ELEMENT REFERENCES ---
const DOM = {
    mediaEngine: document.getElementById("media-engine"),
    gradientBackdrop: document.getElementById("gradient-backdrop"),
    
    // Sidebar elements
    navHome: document.getElementById("nav-home"),
    navSearch: document.getElementById("nav-search"),
    btnCreatePlaylist: document.getElementById("btn-create-playlist"),
    likedSidebarBtn: document.getElementById("lib-liked-songs"),
    likedCountSidebar: document.getElementById("liked-count-sidebar"),
    playlistsListContainer: document.getElementById("playlists-list-container"),
    
    // Main content scrollable
    mainViewport: document.getElementById("main-content-viewport"),
    welcomeGreeting: document.getElementById("welcome-greeting"),
    recentlyPlayedContainer: document.getElementById("recently-played-container"),
    
    // Carousels
    carouselAmman: document.getElementById("carousel-amman"),
    carouselShivaMurugan: document.getElementById("carousel-shiva-murugan"),
    carouselStotrams: document.getElementById("carousel-stotrams"),
    
    // Search elements
    searchBarContainer: document.getElementById("search-bar-container"),
    searchInputField: document.getElementById("search-input-field"),
    btnClearSearch: document.getElementById("btn-clear-search"),
    searchDefaultCategories: document.getElementById("search-default-categories"),
    searchResultsContainer: document.getElementById("search-results-container"),
    topResultCardElement: document.getElementById("top-result-card-element"),
    searchSongRowsContainer: document.getElementById("search-song-rows-container"),
    
    // Playlist detail view
    detailPlaylistCover: document.getElementById("detail-playlist-cover"),
    detailLikedIcon: document.getElementById("detail-liked-icon"),
    detailPlaylistName: document.getElementById("detail-playlist-name"),
    detailPlaylistDescription: document.getElementById("detail-playlist-description"),
    detailPlaylistSongCount: document.getElementById("detail-playlist-song-count"),
    detailPlaylistRuntime: document.getElementById("detail-playlist-runtime"),
    detailPlaylistPlayBtn: document.getElementById("detail-playlist-play-btn"),
    detailPlaylistFollowBtn: document.getElementById("detail-playlist-follow-btn"),
    detailTracksRowsContainer: document.getElementById("detail-tracks-rows-container"),
    
    // Video Canvas panel elements
    videoCanvasContainer: document.getElementById("video-canvas-container"),
    canvasSongTitle: document.getElementById("canvas-song-title"),
    canvasSongArtist: document.getElementById("canvas-song-artist"),
    canvasInfoArtwork: document.getElementById("canvas-info-artwork"),
    canvasInfoTitle: document.getElementById("canvas-info-title"),
    canvasInfoArtist: document.getElementById("canvas-info-artist"),
    canvasInfoCategory: document.getElementById("canvas-info-category"),
    canvasLyricsPreviewContainer: document.getElementById("canvas-lyrics-preview-container"),
    canvasCenterPlayTrigger: document.getElementById("canvas-center-play-trigger"),
    btnCanvasToLyrics: document.getElementById("btn-canvas-to-lyrics"),
    
    // Lyrics view elements
    lyricsTrackArt: document.getElementById("lyrics-track-art"),
    lyricsTrackTitle: document.getElementById("lyrics-track-title"),
    lyricsTrackArtist: document.getElementById("lyrics-track-artist"),
    lyricsTextContainer: document.getElementById("lyrics-text-container"),
    
    // Right drawer (Queue / Visualizer)
    rightQueueDrawer: document.getElementById("right-queue-drawer"),
    btnCloseQueue: document.getElementById("btn-close-queue"),
    visualizerContainer: document.getElementById("visualizer-container"),
    visStatusText: document.getElementById("vis-status-text"),
    queueNowPlayingCard: document.getElementById("queue-now-playing-card"),
    queueNextUpList: document.getElementById("queue-next-up-list"),
    btnClearQueue: document.getElementById("btn-clear-queue"),
    
    // Bottom player controls
    playerTrackArt: document.getElementById("player-track-art"),
    playerTrackTitle: document.getElementById("player-track-title"),
    playerTrackArtist: document.getElementById("player-track-artist"),
    miniVideoModeIndicator: document.getElementById("mini-video-mode-indicator"),
    playerBtnLike: document.getElementById("player-btn-like"),
    
    controlShuffle: document.getElementById("control-shuffle"),
    controlPrev: document.getElementById("control-prev"),
    controlPlayPause: document.getElementById("control-play-pause"),
    controlNext: document.getElementById("control-next"),
    controlRepeat: document.getElementById("control-repeat"),
    
    currentTimeLabel: document.getElementById("current-time-label"),
    durationTimeLabel: document.getElementById("duration-time-label"),
    seekBarTrack: document.getElementById("seek-bar-track"),
    seekBarProgress: document.getElementById("seek-bar-progress"),
    seekBarThumb: document.getElementById("seek-bar-thumb"),
    seekBarRangeInput: document.getElementById("seek-bar-range-input"),
    
    utilityLyrics: document.getElementById("utility-lyrics"),
    utilityQueue: document.getElementById("utility-queue"),
    utilityVideoCanvas: document.getElementById("utility-video-canvas"),
    canvasIndicatorDot: document.getElementById("canvas-indicator-dot"),
    
    utilityVolume: document.getElementById("utility-volume"),
    volumeBarTrack: document.getElementById("volume-bar-track"),
    volumeBarProgress: document.getElementById("volume-bar-progress"),
    volumeBarThumb: document.getElementById("volume-bar-thumb"),
    volumeBarRangeInput: document.getElementById("volume-bar-range-input"),
    
    // Modal
    playlistModal: document.getElementById("playlist-modal"),
    playlistNameInput: document.getElementById("playlist-name-input"),
    modalCancelBtn: document.getElementById("modal-cancel-btn"),
    modalCreateBtn: document.getElementById("modal-create-btn"),
    
    // Header navigation
    navBackBtn: document.getElementById("nav-back-btn"),
    navForwardBtn: document.getElementById("nav-forward-btn")
};

// --- 4. INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    loadLocalStorageData();
    initAppRouting();
    renderHomePageContent();
    renderSidebarPlaylistsList();
    registerEventHandlers();
    updateVolumeSliderVisuals(STATE.volume);
    
    // Set welcome greeting based on time of day
    const hour = new Date().getHours();
    if (hour < 12) DOM.welcomeGreeting.textContent = "Good morning";
    else if (hour < 18) DOM.welcomeGreeting.textContent = "Good afternoon";
    else DOM.welcomeGreeting.textContent = "Good evening";

    // Set media engine initial volume
    DOM.mediaEngine.volume = STATE.volume;
});

// --- Local Storage Management ---
function loadLocalStorageData() {
    // Liked tracks
    const storedLiked = localStorage.getItem("spotify_clone_liked");
    if (storedLiked) {
        STATE.likedTracks = JSON.parse(storedLiked);
    }
    DOM.likedCountSidebar.textContent = STATE.likedTracks.length;
    
    // Custom playlists
    const storedPlaylists = localStorage.getItem("spotify_clone_playlists");
    if (storedPlaylists) {
        STATE.customPlaylists = JSON.parse(storedPlaylists);
    } else {
        // Pre-create a sample "Divine Favourites" custom playlist
        STATE.customPlaylists = {
            "Divine Favourites": []
        };
        saveCustomPlaylists();
    }
}

function saveLikedTracks() {
    localStorage.setItem("spotify_clone_liked", JSON.stringify(STATE.likedTracks));
    DOM.likedCountSidebar.textContent = STATE.likedTracks.length;
}

function saveCustomPlaylists() {
    localStorage.setItem("spotify_clone_playlists", JSON.stringify(STATE.customPlaylists));
}

// --- 5. PAGE ROUTING & NAVIGATION ENGINE ---
function initAppRouting() {
    // Push initial home view into custom history stack
    navigateToView("home", false);
}

function navigateToView(viewName, pushToHistory = true) {
    if (viewName === STATE.activeView && viewName !== "playlist-detail") return;

    // Save previous active state
    STATE.activeView = viewName;

    // Handle view element displaying
    const views = ["home", "search", "playlist-detail", "video-canvas", "lyrics"];
    views.forEach(v => {
        const el = document.getElementById(`view-${v}`);
        if (el) {
            if (v === viewName) {
                el.style.display = "flex";
                el.classList.add("active");
            } else {
                el.style.display = "none";
                el.classList.remove("active");
            }
        }
    });

    // Special: Top search bar display conditions
    if (viewName === "search") {
        DOM.searchBarContainer.style.display = "block";
    } else {
        DOM.searchBarContainer.style.display = "none";
    }

    // Toggle active classes in left sidebar nav links
    if (viewName === "home") {
        DOM.navHome.classList.add("active");
        DOM.navSearch.classList.remove("active");
        DOM.likedSidebarBtn.classList.remove("active");
    } else if (viewName === "search") {
        DOM.navHome.classList.remove("active");
        DOM.navSearch.classList.add("active");
        DOM.likedSidebarBtn.classList.remove("active");
    } else if (viewName === "liked") {
        // Liked songs acts as a playlist detail view
        DOM.navHome.classList.remove("active");
        DOM.navSearch.classList.remove("active");
        DOM.likedSidebarBtn.classList.add("active");
    } else {
        DOM.navHome.classList.remove("active");
        DOM.navSearch.classList.remove("active");
        DOM.likedSidebarBtn.classList.remove("active");
    }

    // Toggle active state for utility panel links in bottom bar
    if (viewName === "lyrics") {
        DOM.utilityLyrics.classList.add("active");
    } else {
        DOM.utilityLyrics.classList.remove("active");
    }

    if (viewName === "video-canvas") {
        DOM.utilityVideoCanvas.classList.add("active");
        DOM.canvasIndicatorDot.style.display = "block";
    } else {
        DOM.utilityVideoCanvas.classList.remove("active");
        DOM.canvasIndicatorDot.style.display = "none";
    }

    // History stack operations
    if (pushToHistory) {
        // Truncate any forward history if we were in the middle of backtracking
        if (STATE.historyPointer < STATE.historyStack.length - 1) {
            STATE.historyStack = STATE.historyStack.slice(0, STATE.historyPointer + 1);
        }
        STATE.historyStack.push({
            view: viewName,
            context: viewName === "playlist-detail" ? { ...STATE.currentPlaylistContext } : null
        });
        STATE.historyPointer++;
    }

    // Update browser buttons active states
    DOM.navBackBtn.style.opacity = STATE.historyPointer > 0 ? "1" : "0.5";
    DOM.navForwardBtn.style.opacity = STATE.historyPointer < STATE.historyStack.length - 1 ? "1" : "0.5";

    // Smoothly scroll back to top of viewport
    DOM.mainViewport.scrollTop = 0;
}

function handleGoBack() {
    if (STATE.historyPointer > 0) {
        STATE.historyPointer--;
        const previousState = STATE.historyStack[STATE.historyPointer];
        
        if (previousState.view === "playlist-detail") {
            STATE.currentPlaylistContext = previousState.context;
            renderPlaylistDetailView(previousState.context.id, previousState.context.type, false);
        } else {
            navigateToView(previousState.view, false);
        }
    }
}

function handleGoForward() {
    if (STATE.historyPointer < STATE.historyStack.length - 1) {
        STATE.historyPointer++;
        const nextState = STATE.historyStack[STATE.historyPointer];

        if (nextState.view === "playlist-detail") {
            STATE.currentPlaylistContext = nextState.context;
            renderPlaylistDetailView(nextState.context.id, nextState.context.type, false);
        } else {
            navigateToView(nextState.view, false);
        }
    }
}

// --- 6. RENDER DATA TO VIEWS ---
function renderHomePageContent() {
    // 1. Render Recently Played (6 quick boxes)
    // Select first 6 tracks from the database as recently played
    DOM.recentlyPlayedContainer.innerHTML = "";
    const quickTracks = TRACK_DATABASE.slice(0, 6);
    quickTracks.forEach((track, index) => {
        const card = document.createElement("div");
        card.className = "recent-item-card";
        card.innerHTML = `
            <img src="${track.coverUrl}" alt="${track.title}" class="recent-item-art">
            <span class="recent-item-text">${track.title}</span>
            <div class="play-btn-float-container">
                <button class="circular-play-btn-green"><i class="fa-solid fa-play"></i></button>
            </div>
        `;
        
        // Quick play button click
        card.querySelector(".circular-play-btn-green").addEventListener("click", (e) => {
            e.stopPropagation();
            const dbIndex = TRACK_DATABASE.findIndex(t => t.id === track.id);
            setContextQueueAndPlay(TRACK_DATABASE, dbIndex, "All Devotional Tracks");
        });

        // Card clicks opens details
        card.addEventListener("click", () => {
            renderPlaylistDetailView(track.category, "category");
        });

        DOM.recentlyPlayedContainer.appendChild(card);
    });

    // 2. Render Amman Shelf Carousel
    renderShelfCarousel(
        TRACK_DATABASE.filter(t => t.category === "amman"),
        DOM.carouselAmman,
        "amman"
    );

    // 3. Render Shiva & Murugan Shelf Carousel
    renderShelfCarousel(
        TRACK_DATABASE.filter(t => t.category === "shiva" || t.category === "murugan"),
        DOM.carouselShivaMurugan,
        "shiva-murugan"
    );

    // 4. Render Stotrams Shelf Carousel
    renderShelfCarousel(
        TRACK_DATABASE.filter(t => t.category === "stotram"),
        DOM.carouselStotrams,
        "stotrams"
    );
}

function renderShelfCarousel(tracks, container, categoryId) {
    container.innerHTML = "";
    tracks.forEach(track => {
        const card = document.createElement("div");
        card.className = "song-card";
        card.innerHTML = `
            <div class="song-card-art-wrapper">
                <img src="${track.coverUrl}" alt="${track.title}" class="song-card-art">
                <div class="play-btn-float-container">
                    <button class="circular-play-btn-green"><i class="fa-solid fa-play"></i></button>
                </div>
            </div>
            <span class="song-card-title">${track.title}</span>
            <span class="song-card-artist">${track.artist}</span>
        `;

        // Card Hover Play Button
        card.querySelector(".circular-play-btn-green").addEventListener("click", (e) => {
            e.stopPropagation();
            const dbIndex = TRACK_DATABASE.findIndex(t => t.id === track.id);
            setContextQueueAndPlay(TRACK_DATABASE, dbIndex, "All Devotional Tracks");
        });

        // Click card to open category detail view
        card.addEventListener("click", () => {
            renderPlaylistDetailView(categoryId, "category");
        });

        container.appendChild(card);
    });
}

// Sidebar list custom playlists rendering
function renderSidebarPlaylistsList() {
    DOM.playlistsListContainer.innerHTML = "";
    
    // Loop through custom playlists stored in state
    Object.keys(STATE.customPlaylists).forEach(playlistName => {
        const item = document.createElement("div");
        item.className = "library-item";
        
        // Count songs
        const count = STATE.customPlaylists[playlistName].length;
        
        item.innerHTML = `
            <img src="https://images.unsplash.com/photo-1487180142328-054b783fc471?auto=format&fit=crop&w=100&q=80" alt="Playlist Art" class="library-item-art">
            <div class="library-item-info">
                <span class="lib-item-title">${playlistName}</span>
                <span class="lib-item-subtitle">Playlist • ${count} songs</span>
            </div>
        `;

        item.addEventListener("click", () => {
            renderPlaylistDetailView(playlistName, "custom");
        });

        DOM.playlistsListContainer.appendChild(item);
    });
}

// Render detailed view (like playlist tracklists)
function renderPlaylistDetailView(id, type = "category", pushToHistory = true) {
    let playlistName = "";
    let playlistDesc = "";
    let coverUrl = "";
    let filteredTracks = [];
    let isLikedSongsPlaylist = false;

    if (type === "category") {
        if (id === "amman") {
            playlistName = "Divine Amman Hits";
            playlistDesc = "Soul stirring classical and modern devotional songs dedicated to Goddess Amman.";
            coverUrl = "https://images.unsplash.com/photo-1609137144813-91b5c92c575a?auto=format&fit=crop&w=400&q=80";
            filteredTracks = TRACK_DATABASE.filter(t => t.category === "amman");
        } else if (id === "shiva-murugan") {
            playlistName = "Lord Shiva & Murugan";
            playlistDesc = "Devotional melodies celebrating Lord Shiva's Tandavam and Lord Murugan's spear of light.";
            coverUrl = "https://images.unsplash.com/photo-1608976478549-34b8c9d4fffc?auto=format&fit=crop&w=400&q=80";
            filteredTracks = TRACK_DATABASE.filter(t => t.category === "shiva" || t.category === "murugan");
        } else if (id === "stotrams") {
            playlistName = "Stotrams & Chantings";
            playlistDesc = "Powerful, Sanskrit and Tamil protective hymns and slokas to awaken spiritual growth.";
            coverUrl = "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=400&q=80";
            filteredTracks = TRACK_DATABASE.filter(t => t.category === "stotram");
        } else {
            // General backup category search tag trigger
            playlistName = "Devotional Jukebox";
            playlistDesc = "A curated assortment of divine devotional video tracks in local storage.";
            coverUrl = "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=400&q=80";
            filteredTracks = TRACK_DATABASE;
        }
    } else if (type === "custom") {
        playlistName = id;
        playlistDesc = `Custom playlist curated with love by Devotee. Add songs directly!`;
        coverUrl = "https://images.unsplash.com/photo-1487180142328-054b783fc471?auto=format&fit=crop&w=400&q=80";
        
        // Grab tracks matching list of IDs
        const trackIds = STATE.customPlaylists[id] || [];
        filteredTracks = TRACK_DATABASE.filter(t => trackIds.includes(t.id));
    } else if (type === "liked") {
        isLikedSongsPlaylist = true;
        playlistName = "Liked Songs";
        playlistDesc = "Your collection of favorite divine melodies, stored locally.";
        coverUrl = ""; // Will use background icon gradients instead
        filteredTracks = TRACK_DATABASE.filter(t => STATE.likedTracks.includes(t.id));
    }

    // Save active context
    STATE.currentPlaylistContext = { id, name: playlistName, type, tracks: filteredTracks };

    // Update UI elements
    DOM.detailPlaylistName.textContent = playlistName;
    DOM.detailPlaylistDescription.textContent = playlistDesc;
    DOM.detailPlaylistSongCount.textContent = `${filteredTracks.length} songs`;
    
    // Estimate runtime (approximate runtime for a list of songs, e.g. 5 mins each)
    const runtimeMins = Math.ceil((filteredTracks.length * 280) / 60);
    DOM.detailPlaylistRuntime.textContent = `about ${runtimeMins} min`;

    if (isLikedSongsPlaylist) {
        DOM.detailPlaylistCover.style.display = "none";
        DOM.detailLikedIcon.style.display = "flex";
    } else {
        DOM.detailPlaylistCover.style.display = "block";
        DOM.detailPlaylistCover.src = coverUrl;
        DOM.detailLikedIcon.style.display = "none";
    }

    // Liked Songs Header Follow heart style
    if (type === "custom") {
        DOM.detailPlaylistFollowBtn.style.display = "inline-flex";
        DOM.detailPlaylistFollowBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`;
        DOM.detailPlaylistFollowBtn.title = "Delete Playlist";
    } else if (isLikedSongsPlaylist) {
        DOM.detailPlaylistFollowBtn.style.display = "none";
    } else {
        DOM.detailPlaylistFollowBtn.style.display = "inline-flex";
        DOM.detailPlaylistFollowBtn.innerHTML = `<i class="fa-regular fa-heart"></i>`;
        DOM.detailPlaylistFollowBtn.title = "Save to Library";
    }

    // Render Rows
    DOM.detailTracksRowsContainer.innerHTML = "";
    if (filteredTracks.length === 0) {
        DOM.detailTracksRowsContainer.innerHTML = `
            <div class="empty-playlist-fallback">
                <i class="fa-solid fa-music fallback-icon"></i>
                <p>No songs in this list yet.</p>
                ${type === "custom" ? '<p class="sub-fallback">Search for songs and add them!</p>' : ""}
            </div>
        `;
    } else {
        filteredTracks.forEach((track, index) => {
            const isPlayingThis = (STATE.currentTrackIndex !== null && TRACK_DATABASE[STATE.currentTrackIndex].id === track.id);
            const isLiked = STATE.likedTracks.includes(track.id);
            
            const row = document.createElement("div");
            row.className = `track-row ${isPlayingThis ? "playing" : ""}`;
            
            // Format dynamic duration (e.g. 4:15)
            // Let's hardcode estimated clean times for list readability
            const staticDurations = {
                "aigiri-nandini": "7:22",
                "gangai-amman": "4:15",
                "lreswari-jukebox": "32:45",
                "oru-thaali": "5:12",
                "shiv-tandav": "9:12",
                "ye-saamy-varuthu": "4:30",
                "kundreri-nindravane": "4:55",
                "santhnam-manakkuthu": "5:40",
                "maruvathoor-108": "15:20",
                "maruvathoor-om-sakthi": "5:10"
            };
            const durationText = staticDurations[track.id] || "4:00";

            row.innerHTML = `
                <span class="col-num">
                    <span class="col-num-text">${index + 1}</span>
                    <span class="col-num-play-icon">${isPlayingThis && STATE.isPlaying ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>'}</span>
                </span>
                <div class="track-title-cell">
                    <img src="${track.coverUrl}" alt="" class="track-row-art">
                    <div class="track-titles">
                        <span class="track-name-main">${track.title}</span>
                        <span class="track-row-artist-sub">${track.artist}</span>
                    </div>
                </div>
                <span class="col-album">${track.album}</span>
                <span class="col-actions">
                    <button class="btn-inline-heart ${isLiked ? "liked" : ""}" title="Like song">
                        <i class="${isLiked ? "fa-solid fa-heart" : "fa-regular fa-heart"}"></i>
                    </button>
                    ${type === "custom" ? `
                    <button class="btn-inline-delete" title="Remove from playlist">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                    ` : `
                    <button class="btn-inline-add-playlist" title="Add to custom playlist" style="background:none;border:none;color:var(--text-secondary);cursor:pointer;padding:8px;"><i class="fa-solid fa-folder-plus"></i></button>
                    `}
                </span>
                <span class="col-time">${durationText}</span>
            `;

            // Inline Heart action click
            row.querySelector(".btn-inline-heart").addEventListener("click", (e) => {
                e.stopPropagation();
                toggleLikeTrack(track.id, e.currentTarget);
            });

            // Inline action for Playlist removal
            if (type === "custom") {
                row.querySelector(".btn-inline-delete").addEventListener("click", (e) => {
                    e.stopPropagation();
                    removeTrackFromCustomPlaylist(playlistName, track.id);
                });
            } else {
                // Add to custom playlist trigger
                row.querySelector(".btn-inline-add-playlist").addEventListener("click", (e) => {
                    e.stopPropagation();
                    promptAddToCustomPlaylist(track.id);
                });
            }

            // Click Row to Play
            row.addEventListener("click", () => {
                const dbIndex = TRACK_DATABASE.findIndex(t => t.id === track.id);
                setContextQueueAndPlay(filteredTracks, filteredTracks.indexOf(track), playlistName);
            });

            DOM.detailTracksRowsContainer.appendChild(row);
        });
    }

    // Make detail view visible
    navigateToView("playlist-detail", pushToHistory);

    // Apply color extract styling to header
    const mainTrack = filteredTracks[0] || { themeColorRGB: "18, 18, 18" };
    DOM.gradientBackdrop.style.background = `linear-gradient(to bottom, rgba(${mainTrack.themeColorRGB}, 0.5) 0%, rgba(18, 18, 18, 0) 100%)`;
}

// Toggle Liked Song state
function toggleLikeTrack(trackId, buttonElement) {
    const idx = STATE.likedTracks.indexOf(trackId);
    if (idx > -1) {
        STATE.likedTracks.splice(idx, 1);
        if (buttonElement) {
            buttonElement.classList.remove("liked");
            buttonElement.innerHTML = `<i class="fa-regular fa-heart"></i>`;
        }
    } else {
        STATE.likedTracks.push(trackId);
        if (buttonElement) {
            buttonElement.classList.add("liked");
            buttonElement.innerHTML = `<i class="fa-solid fa-heart"></i>`;
        }
    }
    saveLikedTracks();
    
    // If we're playing the active liked track, sync the bottom player button too
    if (STATE.currentTrackIndex !== null && TRACK_DATABASE[STATE.currentTrackIndex].id === trackId) {
        syncBottomPlayerHeartState();
    }

    // Refresh views if we are on Liked Songs view
    if (STATE.activeView === "playlist-detail" && STATE.currentPlaylistContext && STATE.currentPlaylistContext.type === "liked") {
        renderPlaylistDetailView("liked", "liked", false);
    }
}

// --- 7. PLAYBACK STATE CONTROLLER (MEDIA ENGINE) ---
function setContextQueueAndPlay(trackList, listIndex, contextName = "") {
    // 1. Establish Queue order
    STATE.currentQueue = trackList.map(track => TRACK_DATABASE.findIndex(t => t.id === track.id));
    STATE.queuePointer = listIndex;
    
    // 2. Play first track in queue
    const databaseIndex = STATE.currentQueue[STATE.queuePointer];
    playTrackAtIndex(databaseIndex);
}

function playTrackAtIndex(index) {
    if (index < 0 || index >= TRACK_DATABASE.length) return;

    STATE.currentTrackIndex = index;
    const track = TRACK_DATABASE[index];

    // Load filename to video engine
    DOM.mediaEngine.src = encodeURIComponent(track.filename);
    DOM.mediaEngine.load();

    // Reset progress slider elements
    updateProgressBar(0, 0);

    // Play Media
    STATE.isPlaying = true;
    DOM.mediaEngine.play()
        .then(() => {
            updatePlayPauseButtonIcon();
            updateBottomPlayerTrackInfo();
            syncBottomPlayerHeartState();
            updateCenterGradientTheme(track);
            syncQueueDrawerUI();
            startVisualizerBarsAnimation();
            renderSyncedLyricsContainer(track);
        })
        .catch(err => {
            console.error("Playback failed to start:", err);
            STATE.isPlaying = false;
            updatePlayPauseButtonIcon();
            stopVisualizerBarsAnimation();
        });

    // Handle Active states inside playlists views
    syncTracksTableActiveRows();
}

function togglePlayPause() {
    if (STATE.currentTrackIndex === null) {
        // Fallback: start playing first track in database if none selected
        playTrackAtIndex(0);
        return;
    }

    if (STATE.isPlaying) {
        DOM.mediaEngine.pause();
        STATE.isPlaying = false;
        stopVisualizerBarsAnimation();
    } else {
        DOM.mediaEngine.play();
        STATE.isPlaying = true;
        startVisualizerBarsAnimation();
    }
    updatePlayPauseButtonIcon();
    syncTracksTableActiveRows();
    syncQueueDrawerUI();
}

function updatePlayPauseButtonIcon() {
    const playIcon = `<i class="fa-solid fa-play"></i>`;
    const pauseIcon = `<i class="fa-solid fa-pause"></i>`;
    
    if (STATE.isPlaying) {
        DOM.controlPlayPause.innerHTML = pauseIcon;
        DOM.controlPlayPause.title = "Pause";
        
        if (DOM.detailPlaylistPlayBtn) {
            DOM.detailPlaylistPlayBtn.innerHTML = pauseIcon;
        }
        if (DOM.canvasCenterPlayTrigger) {
            DOM.canvasCenterPlayTrigger.innerHTML = pauseIcon;
        }
    } else {
        DOM.controlPlayPause.innerHTML = playIcon;
        DOM.controlPlayPause.title = "Play";
        
        if (DOM.detailPlaylistPlayBtn) {
            DOM.detailPlaylistPlayBtn.innerHTML = playIcon;
        }
        if (DOM.canvasCenterPlayTrigger) {
            DOM.canvasCenterPlayTrigger.innerHTML = playIcon;
        }
    }
}

function nextTrack() {
    if (STATE.currentQueue.length === 0) return;

    if (STATE.isRepeat === "track") {
        // Just replay same track
        playTrackAtIndex(STATE.currentTrackIndex);
        return;
    }

    if (STATE.isShuffle) {
        // Pick a random track index in queue that isn't the current one if possible
        const randIndex = Math.floor(Math.random() * STATE.currentQueue.length);
        STATE.queuePointer = randIndex;
    } else {
        STATE.queuePointer++;
        if (STATE.queuePointer >= STATE.currentQueue.length) {
            if (STATE.isRepeat === "queue") {
                STATE.queuePointer = 0;
            } else {
                // Done playing through list
                STATE.queuePointer = STATE.currentQueue.length - 1;
                DOM.mediaEngine.pause();
                STATE.isPlaying = false;
                updatePlayPauseButtonIcon();
                stopVisualizerBarsAnimation();
                return;
            }
        }
    }

    playTrackAtIndex(STATE.currentQueue[STATE.queuePointer]);
}

function prevTrack() {
    // If the track is > 3 seconds, just restart the track (like Spotify)
    if (DOM.mediaEngine.currentTime > 3) {
        DOM.mediaEngine.currentTime = 0;
        return;
    }

    if (STATE.currentQueue.length === 0) return;

    STATE.queuePointer--;
    if (STATE.queuePointer < 0) {
        if (STATE.isRepeat === "queue") {
            STATE.queuePointer = STATE.currentQueue.length - 1;
        } else {
            // Keep at start
            STATE.queuePointer = 0;
        }
    }

    playTrackAtIndex(STATE.currentQueue[STATE.queuePointer]);
}

// Volume Controls
function handleVolumeInput(value) {
    STATE.volume = parseFloat(value);
    DOM.mediaEngine.volume = STATE.volume;
    STATE.isMuted = (STATE.volume === 0);
    
    updateVolumeSliderVisuals(STATE.volume);
    updateVolumeIconState();
}

function updateVolumeSliderVisuals(volume) {
    const percent = volume * 100;
    DOM.volumeBarProgress.style.width = `${percent}%`;
    DOM.volumeBarThumb.style.left = `${percent}%`;
    DOM.volumeBarRangeInput.value = volume;
}

function updateVolumeIconState() {
    let iconClass = "fa-solid fa-volume-high";
    if (STATE.isMuted || STATE.volume === 0) {
        iconClass = "fa-solid fa-volume-xmark";
    } else if (STATE.volume < 0.3) {
        iconClass = "fa-solid fa-volume-off";
    } else if (STATE.volume < 0.7) {
        iconClass = "fa-solid fa-volume-low";
    }
    DOM.utilityVolume.innerHTML = `<i class="${iconClass}"></i>`;
}

function toggleMute() {
    if (STATE.isMuted) {
        STATE.volume = STATE.lastVolume || 0.7;
        STATE.isMuted = false;
    } else {
        STATE.lastVolume = STATE.volume;
        STATE.volume = 0;
        STATE.isMuted = true;
    }
    DOM.mediaEngine.volume = STATE.volume;
    updateVolumeSliderVisuals(STATE.volume);
    updateVolumeIconState();
}

// Repeat Mode Switcher
function toggleRepeatMode() {
    const icon = DOM.controlRepeat.querySelector("i");
    if (STATE.isRepeat === "off") {
        STATE.isRepeat = "queue";
        DOM.controlRepeat.classList.add("active");
        icon.className = "fa-solid fa-repeat";
        DOM.controlRepeat.title = "Repeat: Queue";
    } else if (STATE.isRepeat === "queue") {
        STATE.isRepeat = "track";
        DOM.controlRepeat.classList.add("active");
        icon.className = "fa-solid fa-repeat-1"; // Or lock with standard class
        icon.innerHTML = `<span style="font-size: 8px; position: absolute; right: 0; top: 0; font-weight: bold;">1</span>`;
        DOM.controlRepeat.title = "Repeat: Track";
    } else {
        STATE.isRepeat = "off";
        DOM.controlRepeat.classList.remove("active");
        icon.className = "fa-solid fa-repeat";
        icon.innerHTML = "";
        DOM.controlRepeat.title = "Enable Repeat";
    }
}

// Shuffle mode toggle
function toggleShuffleMode() {
    STATE.isShuffle = !STATE.isShuffle;
    if (STATE.isShuffle) {
        DOM.controlShuffle.classList.add("active");
        DOM.controlShuffle.title = "Disable Shuffle";
    } else {
        DOM.controlShuffle.classList.remove("active");
        DOM.controlShuffle.title = "Enable Shuffle";
    }
}

// --- Sync state UI representations ---
function updateBottomPlayerTrackInfo() {
    const track = TRACK_DATABASE[STATE.currentTrackIndex];
    DOM.playerTrackTitle.textContent = track.title;
    DOM.playerTrackArtist.textContent = track.artist;
    DOM.playerTrackArt.src = track.coverUrl;
    
    // Enable/spin rotation for Audio Mode
    if (STATE.isPlaying && !STATE.isVideoMode) {
        document.querySelector(".player-album-art-wrapper").classList.add("playing-spin");
    } else {
        document.querySelector(".player-album-art-wrapper").classList.remove("playing-spin");
    }

    // Mini indicator on bottom bar
    if (STATE.isVideoMode) {
        DOM.miniVideoModeIndicator.style.display = "flex";
    } else {
        DOM.miniVideoModeIndicator.style.display = "none";
    }
}

function syncBottomPlayerHeartState() {
    const track = TRACK_DATABASE[STATE.currentTrackIndex];
    if (STATE.likedTracks.includes(track.id)) {
        DOM.playerBtnLike.className = "player-heart-btn liked";
        DOM.playerBtnLike.innerHTML = `<i class="fa-solid fa-heart"></i>`;
    } else {
        DOM.playerBtnLike.className = "player-heart-btn";
        DOM.playerBtnLike.innerHTML = `<i class="fa-regular fa-heart"></i>`;
    }
}

function updateCenterGradientTheme(track) {
    DOM.gradientBackdrop.style.background = `linear-gradient(to bottom, rgba(${track.themeColorRGB}, 0.5) 0%, rgba(18, 18, 18, 0) 100%)`;
}

function syncTracksTableActiveRows() {
    const rows = document.querySelectorAll(".track-row");
    rows.forEach(row => {
        const titleText = row.querySelector(".track-name-main").textContent;
        const isCurrent = STATE.currentTrackIndex !== null && TRACK_DATABASE[STATE.currentTrackIndex].title === titleText;
        
        if (isCurrent) {
            row.classList.add("playing");
            const iconContainer = row.querySelector(".col-num-play-icon");
            if (iconContainer) {
                iconContainer.innerHTML = STATE.isPlaying ? `<i class="fa-solid fa-pause"></i>` : `<i class="fa-solid fa-play"></i>`;
            }
        } else {
            row.classList.remove("playing");
            const iconContainer = row.querySelector(".col-num-play-icon");
            if (iconContainer) {
                iconContainer.innerHTML = `<i class="fa-solid fa-play"></i>`;
            }
        }
    });
}

// --- 8. AUDIO / VIDEO CANVAS PLAYBACK ENGINE ---
function toggleVideoCanvasMode() {
    STATE.isVideoMode = !STATE.isVideoMode;

    if (STATE.isVideoMode) {
        // Enable Video Canvas mode
        DOM.utilityVideoCanvas.classList.add("active");
        DOM.canvasIndicatorDot.style.display = "block";
        DOM.miniVideoModeIndicator.style.display = "flex";
        
        // Remove spin rotation on bottom album art
        document.querySelector(".player-album-art-wrapper").classList.remove("playing-spin");

        // Swap viewport and move media elements
        DOM.videoCanvasContainer.appendChild(DOM.mediaEngine);
        DOM.mediaEngine.style.display = "block"; // Make video tags visible

        // Push Canvas layout
        if (STATE.currentTrackIndex !== null) {
            updateCanvasElementsMetadata();
        }
        navigateToView("video-canvas");
    } else {
        // Disable video canvas
        DOM.utilityVideoCanvas.classList.remove("active");
        DOM.canvasIndicatorDot.style.display = "none";
        DOM.miniVideoModeIndicator.style.display = "none";
        
        // Hide video tag and send back to background
        document.body.appendChild(DOM.mediaEngine);
        DOM.mediaEngine.style.display = "none";

        if (STATE.isPlaying) {
            document.querySelector(".player-album-art-wrapper").classList.add("playing-spin");
        }

        navigateToView("home");
    }
    
    // Sync Bottom details
    if (STATE.currentTrackIndex !== null) {
        updateBottomPlayerTrackInfo();
    }
}

function updateCanvasElementsMetadata() {
    const track = TRACK_DATABASE[STATE.currentTrackIndex];
    DOM.canvasSongTitle.textContent = track.title;
    DOM.canvasSongArtist.textContent = track.artist;
    DOM.canvasInfoArtwork.src = track.coverUrl;
    DOM.canvasInfoTitle.textContent = track.title;
    DOM.canvasInfoArtist.textContent = track.artist;
    
    const categoryLabels = {
        "amman": "Devotional Amman Hits",
        "shiva": "Lord Shiva Tandav",
        "murugan": "Lord Murugan Devotional",
        "stotram": "Vedic Chants / Slokas",
        "classics": "Golden Era Devotional"
    };
    DOM.canvasInfoCategory.textContent = categoryLabels[track.category] || "Sacred Songs";

    // Set preview text
    let teaserHtml = "";
    track.lyrics.slice(0, 3).forEach(line => {
        teaserHtml += `${line.text}\n`;
    });
    DOM.canvasLyricsPreviewContainer.innerText = teaserHtml || "Synced lyrics available in the Lyrics view panel.";
}

// --- 9. REALTIME SPECTRUM AUDIO VISUALIZER ---
let visualizerAnimationFrame = null;

function startVisualizerBarsAnimation() {
    if (visualizerAnimationFrame) return;

    DOM.visStatusText.textContent = "Analyzing Frequency Spectrum...";
    const bars = DOM.visualizerContainer.querySelectorAll(".vis-bar");
    
    function animate() {
        if (!STATE.isPlaying) {
            stopVisualizerBarsAnimation();
            return;
        }

        bars.forEach(bar => {
            // Generate arbitrary high fidelity spectrum heights
            const scale = Math.random() * 45 + 5; // Height range from 5px to 50px
            bar.style.height = `${scale}px`;
            
            // Adjust colors slightly for gradients
            const greenVal = Math.floor(Math.random() * 50 + 175); // 175 to 225
            bar.style.backgroundColor = `rgb(29, ${greenVal}, 84)`;
        });

        visualizerAnimationFrame = requestAnimationFrame(animate);
    }

    animate();
}

function stopVisualizerBarsAnimation() {
    if (visualizerAnimationFrame) {
        cancelAnimationFrame(visualizerAnimationFrame);
        visualizerAnimationFrame = null;
    }
    DOM.visStatusText.textContent = "Playback paused";
    
    const bars = DOM.visualizerContainer.querySelectorAll(".vis-bar");
    bars.forEach(bar => {
        bar.style.height = "5px";
        bar.style.backgroundColor = "var(--spotify-green)";
    });
}

// --- 10. PLAY QUEUE MANAGER ---
function syncQueueDrawerUI() {
    if (STATE.currentTrackIndex === null) return;

    // Render active song card
    const track = TRACK_DATABASE[STATE.currentTrackIndex];
    DOM.queueNowPlayingCard.innerHTML = `
        <img src="${track.coverUrl}" alt="" class="queue-item-art">
        <div class="queue-item-info">
            <span class="queue-item-title">${track.title}</span>
            <span class="queue-item-artist">${track.artist}</span>
        </div>
        <span style="color:var(--spotify-green); font-size:16px;"><i class="fa-solid fa-volume-high animate-pulse"></i></span>
    `;

    // Render next up songs list
    DOM.queueNextUpList.innerHTML = "";
    
    // Show remaining items from state.currentQueue
    const upcomingIndices = STATE.currentQueue.slice(STATE.queuePointer + 1);
    
    if (upcomingIndices.length === 0) {
        DOM.queueNextUpList.innerHTML = `
            <p style="color:var(--text-muted); font-size:12px; padding:12px 8px;">Queue is empty. Select a playlist to build a queue.</p>
        `;
    } else {
        upcomingIndices.forEach((dbIndex, qIdx) => {
            const nextTrack = TRACK_DATABASE[dbIndex];
            const item = document.createElement("div");
            item.className = "queue-item-card";
            item.innerHTML = `
                <img src="${nextTrack.coverUrl}" alt="" class="queue-item-art">
                <div class="queue-item-info">
                    <span class="queue-item-title">${nextTrack.title}</span>
                    <span class="queue-item-artist">${nextTrack.artist}</span>
                </div>
                <button class="remove-queue-item-btn" style="background:none;border:none;color:var(--text-muted);cursor:pointer;padding:8px;" title="Remove"><i class="fa-solid fa-xmark"></i></button>
            `;

            // Row click plays this track in the queue order
            item.addEventListener("click", () => {
                STATE.queuePointer = STATE.queuePointer + 1 + qIdx;
                playTrackAtIndex(dbIndex);
            });

            // Queue item removal
            item.querySelector(".remove-queue-item-btn").addEventListener("click", (e) => {
                e.stopPropagation();
                // Remove this index from queue
                const targetPos = STATE.queuePointer + 1 + qIdx;
                STATE.currentQueue.splice(targetPos, 1);
                syncQueueDrawerUI();
            });

            DOM.queueNextUpList.appendChild(item);
        });
    }
}

function clearQueueList() {
    if (STATE.currentQueue.length === 0) return;
    
    // Clear everything except currently playing track
    STATE.currentQueue = [STATE.currentQueue[STATE.queuePointer]];
    STATE.queuePointer = 0;
    syncQueueDrawerUI();
}

// --- 11. SYNCHRONIZED LYRICS ENGINE ---
function renderSyncedLyricsContainer(track) {
    DOM.lyricsTrackArt.src = track.coverUrl;
    DOM.lyricsTrackTitle.textContent = track.title;
    DOM.lyricsTrackArtist.textContent = track.artist;
    DOM.lyricsTextContainer.innerHTML = "";

    if (!track.lyrics || track.lyrics.length === 0) {
        DOM.lyricsTextContainer.innerHTML = `
            <div class="empty-lyrics">
                <p>Lyrics are unavailable for this track.</p>
            </div>
        `;
        return;
    }

    track.lyrics.forEach((line, idx) => {
        const row = document.createElement("div");
        row.className = "lyrics-line";
        row.dataset.time = line.time;
        row.textContent = line.text;

        // Custom jumping seek on lyrics click
        row.addEventListener("click", () => {
            DOM.mediaEngine.currentTime = line.time;
        });

        DOM.lyricsTextContainer.appendChild(row);
    });
}

function updateRealtimeLyricsHighlight(currentTime) {
    if (STATE.activeView !== "lyrics" && STATE.activeView !== "video-canvas") return;

    const track = TRACK_DATABASE[STATE.currentTrackIndex];
    if (!track || !track.lyrics) return;

    // Find the correct active line index based on time boundaries
    let activeIndex = -1;
    for (let i = 0; i < track.lyrics.length; i++) {
        if (currentTime >= track.lyrics[i].time) {
            activeIndex = i;
        } else {
            break;
        }
    }

    if (activeIndex > -1) {
        const lyricLines = DOM.lyricsTextContainer.querySelectorAll(".lyrics-line");
        lyricLines.forEach((line, idx) => {
            if (idx === activeIndex) {
                if (!line.classList.contains("active-line")) {
                    line.classList.add("active-line");
                    // Scroll lyrics container smoothly to center the active line
                    line.scrollIntoView({ behavior: "smooth", block: "center" });
                }
            } else {
                line.classList.remove("active-line");
            }
        });

        // Also update mini preview in Video Canvas View
        if (STATE.activeView === "video-canvas") {
            const currentLine = track.lyrics[activeIndex];
            const nextLine = track.lyrics[activeIndex + 1] || { text: "" };
            DOM.canvasLyricsPreviewContainer.innerHTML = `
                <div style="color:#fff; font-weight:800; font-size: 20px;">${currentLine.text}</div>
                <div style="color:var(--text-secondary); font-size:16px; margin-top:8px;">${nextLine.text}</div>
            `;
        }
    }
}

// --- 12. DYNAMIC REALTIME SEARCH SYSTEM ---
function executeRealtimeSearch(query) {
    const q = query.trim().toLowerCase();
    
    if (q === "") {
        DOM.btnClearSearch.style.display = "none";
        DOM.searchDefaultCategories.style.display = "block";
        DOM.searchResultsContainer.style.display = "none";
        return;
    }

    DOM.btnClearSearch.style.display = "block";
    DOM.searchDefaultCategories.style.display = "none";
    DOM.searchResultsContainer.style.display = "block";

    // Filtering logic
    const results = TRACK_DATABASE.filter(track => 
        track.title.toLowerCase().includes(q) ||
        track.artist.toLowerCase().includes(q) ||
        track.album.toLowerCase().includes(q) ||
        track.category.toLowerCase().includes(q)
    );

    DOM.searchSongRowsContainer.innerHTML = "";

    if (results.length === 0) {
        DOM.topResultCardElement.parentElement.style.display = "none";
        DOM.searchSongRowsContainer.innerHTML = `
            <div style="padding:40px; text-align:center; color:var(--text-secondary); grid-column: span 2;">
                <i class="fa-solid fa-magnifying-glass" style="font-size:36px; margin-bottom:12px;"></i>
                <h3>No results found for "${query}"</h3>
                <p style="font-size:12px; margin-top:6px;">Check spelling or search for another spiritual keyword.</p>
            </div>
        `;
        return;
    }

    // Displays splits
    DOM.topResultCardElement.parentElement.style.display = "flex";
    
    // 1. Render top result card (pick first hit)
    const topHit = results[0];
    DOM.topResultCardElement.innerHTML = `
        <img src="${topHit.coverUrl}" alt="" class="top-result-art">
        <h3 class="top-result-title">${topHit.title}</h3>
        <p class="top-result-meta">Song • <span style="color:#fff; font-weight:600;">${topHit.artist}</span></p>
        <span class="top-result-badge">${topHit.category} Hits</span>
        <div class="play-btn-float-container">
            <button class="circular-play-btn-green"><i class="fa-solid fa-play"></i></button>
        </div>
    `;

    DOM.topResultCardElement.querySelector(".circular-play-btn-green").addEventListener("click", (e) => {
        e.stopPropagation();
        const dbIndex = TRACK_DATABASE.findIndex(t => t.id === topHit.id);
        setContextQueueAndPlay(TRACK_DATABASE, dbIndex, "Search Results");
    });

    DOM.topResultCardElement.addEventListener("click", () => {
        const dbIndex = TRACK_DATABASE.findIndex(t => t.id === topHit.id);
        playTrackAtIndex(dbIndex);
    });

    // 2. Render song list rows (max 5 items)
    results.slice(0, 5).forEach((track, index) => {
        const isPlayingThis = STATE.currentTrackIndex !== null && TRACK_DATABASE[STATE.currentTrackIndex].id === track.id;
        const isLiked = STATE.likedTracks.includes(track.id);
        
        const row = document.createElement("div");
        row.className = `track-row ${isPlayingThis ? "playing" : ""}`;
        row.style.height = "52px";
        row.style.padding = "0 8px";
        
        row.innerHTML = `
            <span class="col-num" style="width:30px; grid-column: 1;">
                <span class="col-num-text"><i class="fa-solid fa-music" style="font-size:12px;"></i></span>
                <span class="col-num-play-icon">${isPlayingThis && STATE.isPlaying ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>'}</span>
            </span>
            <div class="track-title-cell" style="grid-column: 2 / span 3; display:flex;">
                <img src="${track.coverUrl}" alt="" class="track-row-art" style="width:36px; height:36px;">
                <div class="track-titles">
                    <span class="track-name-main" style="font-size:14px;">${track.title}</span>
                    <span class="track-row-artist-sub" style="font-size:12px;">${track.artist}</span>
                </div>
            </div>
            <span class="col-actions" style="grid-column: 5; display:flex; justify-content:flex-end;">
                <button class="btn-inline-heart ${isLiked ? "liked" : ""}" title="Like">
                    <i class="${isLiked ? "fa-solid fa-heart" : "fa-regular fa-heart"}"></i>
                </button>
            </span>
        `;

        row.querySelector(".btn-inline-heart").addEventListener("click", (e) => {
            e.stopPropagation();
            toggleLikeTrack(track.id, e.currentTarget);
        });

        row.addEventListener("click", () => {
            const dbIndex = TRACK_DATABASE.findIndex(t => t.id === track.id);
            setContextQueueAndPlay(results, results.indexOf(track), "Search Results");
        });

        DOM.searchSongRowsContainer.appendChild(row);
    });
}

// --- 13. PLAYLISTS CRUD BUILDER ---
function openCreatePlaylistModal() {
    DOM.playlistModal.style.display = "flex";
    DOM.playlistNameInput.focus();
}

function closeCreatePlaylistModal() {
    DOM.playlistModal.style.display = "none";
    DOM.playlistNameInput.value = "";
}

function handleCreatePlaylistSubmit() {
    let name = DOM.playlistNameInput.value.trim();
    if (name === "") {
        // default fallback naming
        const count = Object.keys(STATE.customPlaylists).length + 1;
        name = `My Playlist #${count}`;
    }

    if (STATE.customPlaylists[name]) {
        alert("A playlist with this name already exists.");
        return;
    }

    STATE.customPlaylists[name] = [];
    saveCustomPlaylists();
    closeCreatePlaylistModal();
    renderSidebarPlaylistsList();
    renderPlaylistDetailView(name, "custom");
}

function removeTrackFromCustomPlaylist(playlistName, trackId) {
    if (!STATE.customPlaylists[playlistName]) return;
    
    const idx = STATE.customPlaylists[playlistName].indexOf(trackId);
    if (idx > -1) {
        STATE.customPlaylists[playlistName].splice(idx, 1);
        saveCustomPlaylists();
        renderSidebarPlaylistsList();
        // Refresh detail view
        renderPlaylistDetailView(playlistName, "custom", false);
    }
}

function deleteCustomPlaylist(playlistName) {
    if (!confirm(`Are you sure you want to delete the playlist "${playlistName}"?`)) return;
    
    delete STATE.customPlaylists[playlistName];
    saveCustomPlaylists();
    renderSidebarPlaylistsList();
    navigateToView("home");
}

function promptAddToCustomPlaylist(trackId) {
    const listNames = Object.keys(STATE.customPlaylists);
    if (listNames.length === 0) {
        alert("You have no custom playlists created yet. Click the '+' button in the sidebar to create one.");
        return;
    }

    // Create a beautiful premium overlay list dynamically
    const container = document.createElement("div");
    container.className = "modal-overlay";
    container.id = "add-to-playlist-overlay";
    
    let optionsHtml = "";
    listNames.forEach(name => {
        optionsHtml += `<button class="btn-primary" style="margin-bottom:8px; width:100%; text-align:left; background:var(--bg-surface-elevated); color:#fff; border:1px solid var(--border-color);" data-name="${name}">${name}</button>`;
    });

    container.innerHTML = `
        <div class="playlist-modal-card" style="width:340px;">
            <h3 style="font-size:18px; margin-bottom:16px;">Add to custom playlist</h3>
            <div style="max-height:200px; overflow-y:auto; margin-bottom:20px;">
                ${optionsHtml}
            </div>
            <button class="btn-secondary" id="add-to-playlist-cancel-btn">Cancel</button>
        </div>
    `;

    document.body.appendChild(container);

    // Bind cancellation
    container.querySelector("#add-to-playlist-cancel-btn").addEventListener("click", () => {
        container.remove();
    });

    // Bind adding
    container.querySelectorAll("[data-name]").forEach(btn => {
        btn.addEventListener("click", () => {
            const playlistName = btn.dataset.name;
            if (!STATE.customPlaylists[playlistName].includes(trackId)) {
                STATE.customPlaylists[playlistName].push(trackId);
                saveCustomPlaylists();
                renderSidebarPlaylistsList();
            }
            container.remove();
        });
    });
}

// --- 14. EVENT HANDLER ATTACHMENTS ---
function registerEventHandlers() {
    // 1. Navigation sidebar triggers
    DOM.navHome.addEventListener("click", () => navigateToView("home"));
    DOM.navSearch.addEventListener("click", () => navigateToView("search"));
    DOM.likedSidebarBtn.addEventListener("click", () => renderPlaylistDetailView("liked", "liked"));
    
    // 2. Playlists creations
    DOM.btnCreatePlaylist.addEventListener("click", openCreatePlaylistModal);
    DOM.modalCancelBtn.addEventListener("click", closeCreatePlaylistModal);
    DOM.modalCreateBtn.addEventListener("click", handleCreatePlaylistSubmit);
    DOM.playlistNameInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleCreatePlaylistSubmit();
    });

    // 3. Search inputs
    DOM.searchInputField.addEventListener("input", (e) => {
        executeRealtimeSearch(e.target.value);
    });
    DOM.btnClearSearch.addEventListener("click", () => {
        DOM.searchInputField.value = "";
        executeRealtimeSearch("");
    });

    // Genre Cards Search tags search click shortcut
    document.querySelectorAll("[data-search-tag]").forEach(card => {
        card.addEventListener("click", () => {
            const tag = card.dataset.searchTag;
            DOM.searchInputField.value = tag;
            executeRealtimeSearch(tag);
        });
    });

    // 4. Header buttons
    DOM.navBackBtn.addEventListener("click", handleGoBack);
    DOM.navForwardBtn.addEventListener("click", handleGoForward);

    // Scroll listeners on navbar to add scrolled class background
    DOM.mainViewport.addEventListener("scroll", (e) => {
        const topNavbar = document.querySelector(".top-navbar");
        if (e.target.scrollTop > 50) {
            topNavbar.classList.add("scrolled");
        } else {
            topNavbar.classList.remove("scrolled");
        }
    });

    // 5. Media Engine events
    DOM.mediaEngine.addEventListener("timeupdate", () => {
        const current = DOM.mediaEngine.currentTime;
        const total = DOM.mediaEngine.duration || 0;
        
        // Update seek slide visual bars
        updateProgressBar(current, total);
        
        // Update lyrics rows highlighting
        updateRealtimeLyricsHighlight(current);
    });

    DOM.mediaEngine.addEventListener("ended", () => {
        nextTrack();
    });

    DOM.mediaEngine.addEventListener("loadedmetadata", () => {
        const total = DOM.mediaEngine.duration || 0;
        updateProgressBar(0, total);
    });

    // 6. Playback Control actions
    DOM.controlPlayPause.addEventListener("click", togglePlayPause);
    DOM.detailPlaylistPlayBtn.addEventListener("click", togglePlayPause);
    DOM.canvasCenterPlayTrigger.addEventListener("click", togglePlayPause);
    DOM.controlNext.addEventListener("click", nextTrack);
    DOM.controlPrev.addEventListener("click", prevTrack);
    DOM.controlRepeat.addEventListener("click", toggleRepeatMode);
    DOM.controlShuffle.addEventListener("click", toggleShuffleMode);

    // Custom seek bar tracking events
    // Click track jumps
    DOM.seekBarRangeInput.addEventListener("input", (e) => {
        const targetPercent = parseFloat(e.target.value);
        if (DOM.mediaEngine.duration) {
            const newTime = (targetPercent / 100) * DOM.mediaEngine.duration;
            DOM.mediaEngine.currentTime = newTime;
        }
    });

    // 7. Liked toggle on bottom bar
    DOM.playerBtnLike.addEventListener("click", () => {
        if (STATE.currentTrackIndex !== null) {
            const track = TRACK_DATABASE[STATE.currentTrackIndex];
            toggleLikeTrack(track.id, DOM.playerBtnLike);
        }
    });

    // Follow delete playlist detail header
    DOM.detailPlaylistFollowBtn.addEventListener("click", () => {
        if (STATE.currentPlaylistContext && STATE.currentPlaylistContext.type === "custom") {
            deleteCustomPlaylist(STATE.currentPlaylistContext.name);
        }
    });

    // Show See All on home carousel shelves
    document.querySelectorAll(".see-all-link").forEach(link => {
        link.addEventListener("click", () => {
            const shelf = link.dataset.shelf;
            renderPlaylistDetailView(shelf, "category");
        });
    });

    // 8. Bottom utilities triggers
    DOM.utilityLyrics.addEventListener("click", () => {
        if (STATE.currentTrackIndex === null) return;
        
        if (STATE.activeView === "lyrics") {
            // go back to home or previous
            navigateToView("home");
        } else {
            renderSyncedLyricsContainer(TRACK_DATABASE[STATE.currentTrackIndex]);
            navigateToView("lyrics");
        }
    });

    DOM.utilityQueue.addEventListener("click", () => {
        const container = document.querySelector(".spotify-container");
        container.classList.toggle("queue-open");
        syncQueueDrawerUI();
    });

    DOM.btnCloseQueue.addEventListener("click", () => {
        const container = document.querySelector(".spotify-container");
        container.classList.remove("queue-open");
    });

    DOM.btnClearQueue.addEventListener("click", clearQueueList);

    DOM.utilityVideoCanvas.addEventListener("click", toggleVideoCanvasMode);
    DOM.btnCanvasToLyrics.addEventListener("click", () => {
        if (STATE.currentTrackIndex === null) return;
        renderSyncedLyricsContainer(TRACK_DATABASE[STATE.currentTrackIndex]);
        navigateToView("lyrics");
    });

    // 9. Volume Bar events
    DOM.volumeBarRangeInput.addEventListener("input", (e) => {
        handleVolumeInput(e.target.value);
    });
    DOM.utilityVolume.addEventListener("click", toggleMute);
}

// Helper to convert seconds into 0:00 structure
function formatTime(seconds) {
    if (isNaN(seconds) || seconds === Infinity) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function updateProgressBar(current, total) {
    DOM.currentTimeLabel.textContent = formatTime(current);
    DOM.durationTimeLabel.textContent = formatTime(total);

    const percent = total > 0 ? (current / total) * 100 : 0;
    DOM.seekBarProgress.style.width = `${percent}%`;
    DOM.seekBarThumb.style.left = `${percent}%`;
    DOM.seekBarRangeInput.value = percent;
}
