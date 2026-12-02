const {
    aceVimMap,
    mapkey,
    imap,
    imapkey,
    getClickableElements,
    vmapkey,
    map,
    unmap,
    unmapAllExcept,
    vunmap,
    cmap,
    addSearchAlias,
    removeSearchAlias,
    tabOpenLink,
    readText,
    Clipboard,
    Front,
    Hints,
    Visual,
    RUNTIME
} = api;

// an example to create a new mapping `ctrl-y`
api.mapkey('<ctrl-y>', 'Show me the money', function() {
    Front.showPopup('a well-known phrase uttered by characters in the 1996 film Jerry Maguire (Escape to close).');
});

// api.unmapAllExcept(['j'], /youtube.com/);

// settings.repeatThreshold = 2

api.unmap("[[", /youtube.com|vk.com|vk.ru|vkvideo.ru|rutube.ru/);
api.unmap("]]", /youtube.com|vk.com|vk.ru|vkvideo.ru|rutube.ru/);
api.unmap("c", /youtube.com|vk.com/);
api.unmap("E", /github.com/);
api.map("e", "f")
api.map("gm", "gp")
api.unmap("f", /youtube.com|vk.com|vk.ru|vkvideo.ru|rutube.ru|kinogo.media/);
// api.unmap("f", /rutube.ru/);
api.unmap("t", /rutube.ru/);
api.unmap("1", /youtube.com/);
api.unmap("m", /youtube.com|vk.com|vk.ru|vkvideo.ru|rutube.ru|kinogo.media/);
api.unmap('<Ctrl-h>');
api.unmap('<Ctrl-a>');
api.unmap('P');
api.unmap('U');
api.unmap('S')
api.unmap('D')

// api.mapkey("e", '#1Open a link, press SHIFT to flip overlapped hints, hold SPACE to hide hints', function() {
//     hints.create("", hints.dispatchMouseClick);
// });

mapkey('gp', '#4Go to the playing tab', function() {
    RUNTIME('getTabs', { queryInfo: {audible: true}}, response => {
        if (response.tabs?.at(0)) {
            const tab = response.tabs[0]
            RUNTIME('focusTab', {
                windowId: tab.windowId,
                tabId: tab.id
            });
        }
    })
}, { repeatIgnore: true });

if (window.location.hostname === 'www.youtube.com' || window.location.hostname === 'www.youtu.be') {
    settings.digitForRepeat = false;
    api.map("e", "f")
    api.unmap("f")
    api.unmap("v")
    api.map("T", "t");
    api.unmap("t");

    api.mapkey('h', 'YT. toggle chapters list(help of chapters)', function() {
        document.querySelector('#__youtube-chapters-in-player__button > button:nth-child(1)').click()
    } );
    api.mapkey('l', 'YT. toggle like', function() {
        document.querySelector('like-button-view-model:nth-child(1) > toggle-button-view-model:nth-child(1) > button-view-model:nth-child(1) > button:nth-child(1)').click()
    } );
    api.mapkey('D', 'YT. toggle dislike', function() {
        let manageBar = document.querySelector('ytd-menu-renderer.ytd-watch-metadata > div:nth-child(1)')
        let dislikeButton = manageBar.querySelector('dislike-button-view-model:nth-child(2) > toggle-button-view-model:nth-child(1) > button-view-model:nth-child(1) > button:nth-child(1)')
        dislikeButton.click()
    } );
    api.mapkey('<Alt-l>', 'YT. toggle loop', function() {
        document.querySelector('button.ytp-efyt-button:nth-child(1)').click()
    } );
    api.mapkey('E', 'YT. toggle expand/shrink video view', function() {
        // document.querySelector('button.ytp-button:nth-child(13)').click()
        document.getElementById('efyt-size').click()
    } );
    api.mapkey('P', 'YT. take Page screenshot of video (Print screen)', function() {
        document.getElementById('efyt-screenshot').click()
    } );
    api.mapkey('C', 'YT. toggle cinema-mode', function() {
        document.getElementById('efyt-cinema-mode').click()
    } );
    api.mapkey('ss', 'YT. save to playlist', function() {
        let saveButton = document.querySelector('button[aria-label="Save to playlist"]');
        saveButton.click();
    } );

    // this function toggles playlists visibility by added videos
    let hideUnchecked = false;
    function togglePlaylistItems() {
        hideUnchecked = !hideUnchecked;

        document.querySelectorAll(
            'yt-contextual-sheet-layout span.ytListItemViewModelImage svg path'
        ).forEach(path => {
            const checked = !path.getAttribute('d').includes('V4h14v16.233');
            const item = path.closest('yt-list-item-view-model');

            if (item) {
                item.style.display = (!checked && hideUnchecked) ? 'none' : '';
            }
        });
    }

    api.mapkey('sa', 'YT. toggle playlist(s) containing this video(added)', function() {
        togglePlaylistItems();
    } );

    // wait until menu render
    const interval = setInterval(() => {
        // listen and apply colors of 'dislike' button
        let mBar = document.querySelector(
            'ytd-menu-renderer.ytd-watch-metadata > div:nth-child(1)'
        )
        if (!mBar) return;
    
        let disButton = mBar.querySelector(
            'dislike-button-view-model:nth-child(2) > toggle-button-view-model:nth-child(1) > button-view-model:nth-child(1) > button:nth-child(1)'
        )
        if (!disButton) return;
        clearInterval(interval);

        if (disButton) {
          const applyDislikeStyle = () => {
            const pressed = disButton.getAttribute('aria-pressed') === 'true';
        
            if (pressed) {
              disButton.style.borderColor = 'red';
              disButton.style.borderStyle = 'groove';
            } else {
              disButton.style.borderColor = '';
              disButton.style.borderStyle = '';
            }
          };
        
          // initial state
          applyDislikeStyle();
        
          // watch for changes
          const dislikeObserver = new MutationObserver(applyDislikeStyle);
        
          dislikeObserver.observe(disButton, {
            attributes: true,
            attributeFilter: ['aria-pressed']
          });
        }
    }, 300);

}

if (window.location.href.includes('youtube.com/shorts/')) {
    settings.digitForRepeat = false;
    api.map("e", "f")
    api.unmap("f")
    api.unmap("v")
    api.map("T", "t");
    api.unmap("t");

    api.mapkey('s', 'YT. save short to playlist', function() {
        // hover over the video and click dots to open the buttons list
        let vid = document.querySelector('.html5-video-container')
        vid.dispatchEvent(new MouseEvent('mouseenter', {
          bubbles: true,
          cancelable: true,
          view: window
        }));

        let dots = document.querySelector('#button-shape > button:nth-child(1) > yt-touch-feedback-shape:nth-child(2) > div:nth-child(2)')
        dots.click()

        // wait until menu items render, then look for the one with "Save" text
        const interval = setInterval(() => {
            const save_to = target = [...document.querySelectorAll('span')].find(el => el.textContent.toLowerCase().includes('save to playlist'));
            if (!save_to === undefined) return;
            save_to.click();
            clearInterval(interval);
            return;
        }, 200);
    } );

    api.mapkey('l', 'YT. toggle like short', function() {
        let like_view = document.getElementsByClassName('ytLikeButtonViewModelHost')[0]
        let like_button = like_view.getElementsByClassName('ytSpecTouchFeedbackShapeFill')[0]
        like_button.click()
    } );

    api.mapkey('D', 'YT. toggle dislike short', function() {
        let dislike_view = document.getElementsByClassName('ytDislikeButtonViewModelHost')[0]
        let dislike_button = dislike_view.getElementsByClassName('ytSpecTouchFeedbackShapeFill')[0]
        dislike_button.click()
    } );
}

settings.blocklist = {
    "https://mail.zealous.tech": 1
},
// api.mapkey('j', '#4Move down', function() {
//     RUNTIME("down", {backward: true});
// }, {repeatIgnore: false, domain: /youtube.com/i});
api.mapkey('H', '#4Go back in history', function() {
    history.go(-1);
}, {repeatIgnore: true});
api.mapkey('L', '#4Go forward in history', function() {
    history.go(1);
}, {repeatIgnore: true});
api.mapkey('J', '#4Go one tab left', function() {
    RUNTIME("previousTab");
}, {repeatIgnore: true});
api.mapkey('K', '#4Go one tab right', function() {
    RUNTIME("nextTab");
}, {repeatIgnore: true});

api.mapkey('S', 'Open omnibar', function() {
    Front.openOmnibar({type: "TabURLs"});
} );
// api.mapkey("e", '#1Open a link, press SHIFT to flip overlapped hints, hold SPACE to hide hints', function() {
//     hints.create("", hints.dispatchMouseClick);
// }, {repeatIgnore: true});

function waitForElement(selectorOrFn, timeout = 10000) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const check = () => {
      const el = typeof selectorOrFn === "function" ? selectorOrFn() : document.querySelector(selectorOrFn);
      if (el) return resolve(el);
      if (Date.now() - start >= timeout) return reject("Timeout waiting for element");
      requestAnimationFrame(check);
    };
    check();
  });
}

async function selectOptionByText(optionText) {
  // Find dropdown options container
  const option = await waitForElement(() => 
    Array.from(document.querySelectorAll('.option'))
      .find(opt => opt.textContent.trim() === optionText)
  );
  option?.click();
}

if (window.location.hostname === 'github.com') {
    api.mapkey('<Ctrl-c>', 'GH. commit changes', function() {
        let commit = [...document.querySelectorAll('span')].find(el => el.textContent.trim().startsWith('Commit changes...'));
        commit.click()
    } );
}


if (window.location.hostname === 'app.dupdub.com') {
    api.mapkey('w', 'dupdub. pass through Welcome screen', function() {
        async function passWelcomeScreen() {
            // select 'describes you' option
            Array.from(document.querySelectorAll('p'))
                .find(el => el.textContent.trim() === 'Teacher / Trainer').click()
            // click on 'Continue' button
            Array.from(document.querySelectorAll('span'))
                .find(el => el.textContent.trim() === 'Continue').click()

            // select 'type of business' option
            let option = await waitForElement(el => 
              Array.from(document.querySelectorAll('p'))
                .find(p => p.textContent.trim() === 'Education'), 
              2000
            );
            option.click();
            // click on 'Continue' button
            Array.from(document.querySelectorAll('span'))
                .find(el => el.textContent.trim() === 'Continue').click()

            // select 'kind of content' option
            option = await waitForElement(el => 
              Array.from(document.querySelectorAll('p'))
                .find(p => p.textContent.trim() === 'Audiobook'), 
              2000
            );
            option.click();
            // click on 'Continue' button
            Array.from(document.querySelectorAll('span'))
                .find(el => el.textContent.trim() === 'Submit').click()

            // close dialogue
            let closeDialogue = await waitForElement(el => 
              document.getElementsByClassName('close-icon')[0], 
              3000
            );
            closeDialogue.click();
        }

        passWelcomeScreen().catch(console.error);
    } );

    api.mapkey('s', 'dupdub. select voiceover for TTS', function() {
        async function setTTSvoiceover() {
            // open voiceovers list
            Array.from(document.querySelectorAll('span'))
                .find(el => el.textContent.trim() === 'More voiceovers').click()
            // set language
            const options = await waitForElement(() => 
                document.getElementsByClassName('category-item-wrapper')
            );
            options[0].querySelector('.stext').click()
            setTimeout(selectOptionByText('Russian'), 300)
            // set gender
            options[1].querySelector('.stext').click()
            setTimeout(selectOptionByText('Male'), 300)
        }

        setTTSvoiceover().catch(console.error);
    } );

    api.mapkey('e', 'dupdub. export current TTS as mp3', function() {
        async function exportMp3Sequence() {
          // click export dropdown button
          const exportMenuBtn = await waitForElement('.export-span.el-popover__reference');
          exportMenuBtn.click();
        
          // click MP3 option
          const mp3Btn = await waitForElement(() =>
            Array.from(document.querySelectorAll('.option-item-title'))
              .find(el => el.textContent.trim() === 'WAV')
          );
          mp3Btn.click();
        
          // click Export in second menu
          const exportBtn = await waitForElement(() =>
            Array.from(document.querySelector('.export-container').querySelectorAll('span'))
              .find(el => el.textContent.trim() === 'Export')
          );
          exportBtn.click();
        }

        exportMp3Sequence().catch(console.error);
    } );

    api.mapkey('<Ctrl-g>', 'dupdub. generate voiceover', function() {
        async function generateVoiceover() {
          // click export dropdown button
          const generateBtn = document.querySelector('.play-icon');
          generateBtn.click();
        }
        generateVoiceover().catch(console.error);
    } );

    api.mapkey('l', 'dupdub. logout', function() {
        async function logout() {
            // need to hover over the profile icon which will create 'Logout' div in dom
            const userInfoWrapper = document.querySelector('.user-info-wrapper');
            
            // create a mouseenter event
            const mouseEnterEvent = new MouseEvent('mouseenter', {
              bubbles: true,
              cancelable: true,
              view: window
            });
            
            // create a mouseleave event (if you need to simulate hover out as well)
            const mouseLeaveEvent = new MouseEvent('mouseleave', {
              bubbles: true,
              cancelable: true,
              view: window
            });
            
            // simulate the mouseenter event
            userInfoWrapper.dispatchEvent(mouseEnterEvent);
            // simulate the mouseleave event (if needed after some delay)
            let logoutButton = await waitForElement(el => 
              document.querySelector('.gtm-editor-logout'), 
              1000
            );
            logoutButton.click();
            userInfoWrapper.dispatchEvent(mouseLeaveEvent);
        }

        logout().catch(console.error);
    } );
}

// if (window.location.hostname.includes("kino")) {
//     settings.digitForRepeat = false;
//     api.map("e", "f")
//     api.unmap("f")
//     api.map("T", "t");
//     api.unmap("t");
// }

// only keep E, R and T from Surfingkeys for gmail.com and twitter.com
// api.unmapAllExcept(['E','R','T'], /gmail.com|twitter.com/);
// api.unmap([']]','[[','T','t'], "/.*mail.google.com.*|.*inbox.google.com.*|trello.com|duolingo.com|youtube.com");


// Tabs
// api.mapkey('J', '#3Go one tab left', 'RUNTIME("previousTab")');
// api.mapkey('K', '#3Go one tab right', 'RUNTIME("nextTab")');

// --- VK mapping
api.mapkey('p', 'VK. repeat audio', function() {
    if (window.location.hostname === "vk.ru" || window.location.hostname === "vk.com") {
        var repeat_icon = document.querySelector('[class*=vkuiIcon--repeat_]');
        if (repeat_icon) {
            repeat_icon.parentElement.click();
        }
    } else {
        
    }
});

api.mapkey('aa', 'VK. sdd audiotrack to list', function() {
    if (window.location.hostname === "vk.ru" || window.location.hostname === "vk.com") {
        var add_icon = document.querySelector('.vkuiIcon--add_24');
        if (add_icon) {
            add_icon.parentElement.click();
        }
    }
});

// set theme
settings.theme = `
.sk_theme {
    font-family: Input Sans Condensed, Charcoal, sans-serif;
    font-size: 10pt;
    background: #24272e;
    color: #abb2bf;
}
.sk_theme tbody {
    color: #fff;
}
.sk_theme input {
    color: #d0d0d0;
}
.sk_theme .url {
    color: #61afef;
}
.sk_theme .annotation {
    color: #56b6c2;
}
.sk_theme .omnibar_highlight {
    color: #528bff;
}
.sk_theme .omnibar_timestamp {
    color: #e5c07b;
}
.sk_theme .omnibar_visitcount {
    color: #98c379;
}
.sk_theme #sk_omnibarSearchResult ul li:nth-child(odd) {
    background: #303030;
}
.sk_theme #sk_omnibarSearchResult ul li.focused {
    background: #3e4452;
}
#sk_status, #sk_find {
    font-size: 20pt;
}`;
// click `Save` button to make above settings to take effect.</ctrl-i></ctrl-y>
