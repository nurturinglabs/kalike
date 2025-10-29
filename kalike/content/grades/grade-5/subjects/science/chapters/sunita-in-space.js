/**
 * Chapter: Sunita in Space
 * Grade: 5
 * Subject: Science
 * Topic: Space, Gravity, Earth, and Celestial Bodies
 *
 * Educational Objectives:
 * - Understand the shape of Earth and how gravity works
 * - Learn about life in space and zero gravity
 * - Explore the moon, stars, and celestial observations
 * - Understand borders are human-made constructs
 * - Learn about space exploration and astronauts
 */

export const sunitaInSpaceContent = {
    chapterId: 'sunita-in-space',
    chapterNumber: 6,
    title: 'Sunita in Space',
    subject: 'science',
    grade: 5,

    // Hero section
    hero: {
        title: '🚀 Sunita in Space',
        subtitle: 'Explore space, gravity, Earth from above, and the wonders of the universe',
        image: 'assets/images/space-astronaut.jpg',
        imageAlt: 'Astronaut floating in space with Earth in background'
    },

    // Learning objectives
    objectives: [
        'Understand why Earth is round and how gravity keeps us from falling off',
        'Learn about life in space without gravity - floating, eating, and working',
        'Explore how Earth looks from space and understand that borders are human-made',
        'Observe the moon phases and understand celestial movements',
        'Appreciate the achievements of space explorers like Sunita Williams and Kalpana Chawla'
    ],

    // Main content sections
    sections: [
        {
            id: 'earth-shape',
            title: '🌍 What is Our Earth Really Like?',
            content: [
                {
                    type: 'text',
                    text: 'Uzaira and Shahmir are playing with a globe, discussing an exciting visit from astronaut Sunita Williams. As they look at the globe, they wonder: if Earth is round like this globe, where exactly are we? And why don\'t people on the "bottom" fall off?'
                },
                {
                    type: 'dialogue',
                    speakers: ['Uzaira', 'Shahmir'],
                    conversation: [
                        {
                            speaker: 'Uzaira',
                            text: 'Sunita Williams is visiting our school tomorrow! She spent more than six months in space.'
                        },
                        {
                            speaker: 'Shahmir',
                            text: 'Where is space on this globe? I can see America and Africa, but where\'s space?'
                        },
                        {
                            speaker: 'Uzaira',
                            text: 'The sky, stars, sun, and moon - they are all in space! From her spaceship, Sunita could see Earth looking just like this globe.'
                        },
                        {
                            speaker: 'Shahmir',
                            text: 'But if we\'re on the globe like this (placing a pen on it), we would all fall off! We must be inside the globe.'
                        },
                        {
                            speaker: 'Uzaira',
                            text: 'If we\'re inside, then where is the sky, sun, and moon? We must be ON the globe. But then... why doesn\'t the sea water fall off?'
                        }
                    ]
                },
                {
                    type: 'highlight',
                    text: '🤔 Big Question: If Earth is round like a globe, how is it that we don\'t fall off? Do people in Argentina stand upside down?'
                },
                {
                    type: 'text',
                    text: 'These are exactly the questions that puzzled people for thousands of years! Even scientists struggled to understand Earth\'s shape. It\'s difficult to imagine, but people in Argentina and India are actually standing "upside down" in relation to each other - yet neither group falls off! There is actually no "up" and "down" on Earth; it\'s all relative.'
                }
            ]
        },

        {
            id: 'life-in-space',
            title: '🛸 Sunita\'s Experiences of Living in Space',
            content: [
                {
                    type: 'text',
                    text: 'When Sunita Williams came to India, thousands of children got to meet her. She came to fulfill her friend Kalpana Chawla\'s dream of meeting Indian children. Here\'s what Sunita shared about life 360 kilometers above Earth:'
                },
                {
                    type: 'list',
                    title: 'Amazing Things About Living in Space',
                    items: [
                        '**Floating Everywhere**: We could not sit at one place. We kept floating in the spaceship from one end to another!',
                        '**Water Blobs**: Water doesn\'t stay at one place. It floats around as blobs. To wash our face or hands, we had to catch these blobs and wet paper with them.',
                        '**Floating Food**: We ate very differently there. The real fun was when all of us would float into the dining area and catch the floating food packets!',
                        '**Standing Hair**: In space there was no need to use a comb. My hair kept standing all the time!',
                        '**No Walking**: Not being able to walk, we had to get used to floating around. To stay at one place, we had to strap ourselves there. Papers also had to be stuck to the wall of the spaceship.',
                        '**Our Feet Don\'t Stay on the Floor**: Everything and everyone just floats! It was a lot of fun living in space but it was also difficult.'
                    ]
                },
                {
                    type: 'highlight',
                    text: '🚀 Why did this happen? Because Sunita went 360 kilometers away from Earth, where Earth\'s gravitational pull is very weak. At that distance, everything floats!'
                }
            ]
        },

        {
            id: 'gravity',
            title: '⬇️ The Amazing Force of Gravity',
            content: [
                {
                    type: 'text',
                    text: 'On Earth, when we throw something up, it comes down. When we throw a ball in the air, it falls back and we can catch it. We don\'t keep floating around. When we fill a glass or bucket with water, it stays there - it doesn\'t float around in blobs like Sunita Williams experienced.'
                },
                {
                    type: 'text',
                    text: '**What makes this happen?**'
                },
                {
                    type: 'highlight',
                    text: '🌍 It is something special about the Earth that makes this happen! The Earth pulls everything towards itself. This pull is called gravity (though we don\'t need to use that word - just understand that Earth pulls things toward its center).'
                },
                {
                    type: 'text',
                    text: 'This is why:'
                },
                {
                    type: 'list',
                    items: [
                        'Children slide **down** the slide, not up',
                        'Water flows **downwards** on any slope - on mountains too, water flows downwards, not upwards',
                        'People in Argentina don\'t fall off - Earth pulls them toward its center, just like it pulls us',
                        'The sea water doesn\'t fall off - it\'s pulled toward Earth\'s center',
                        'When Sunita\'s hair wasn\'t pulled by Earth, it stood up in all directions!'
                    ]
                },
                {
                    type: 'activity',
                    title: '🎮 Classroom Becomes a Spaceship!',
                    text: 'Close your eyes. Imagine that your class is a spaceship. Zooo...m – in 10 minutes you have entered space. Your spaceship is now going around the Earth. Now imagine:\n\n- Are you able to sit at one place?\n- What about your hair?\n- Oh, look… where are your bags and books going?\n- And what is your teacher doing? Where is her chalk?\n- How did you eat your food during the break? How did you drink water?\n- What happened to the ball that you threw up?\n\nAct out or draw the scene!'
                }
            ]
        },

        {
            id: 'earth-from-space',
            title: '🌏 Seeing Earth from Space',
            content: [
                {
                    type: 'text',
                    text: 'From thousands of years ago, people could only imagine what Earth looked like. Scientists tried hard to find out - how big is the Earth, how does it go around? Today, thanks to photographs from spaceships, we know exactly what Earth looks like from space.'
                },
                {
                    type: 'text',
                    text: 'Sunita describes her view: "The earth looks so beautiful and amazing. We could watch it for hours from the window of the spaceship. We could clearly see the curved shape of the earth."'
                },
                {
                    type: 'activity',
                    title: '🔍 Looking at Earth Photos',
                    text: 'When you look at photographs of Earth from space:\n\n- Can you see India?\n- Can you recognize any other place?\n- Where is the sea? (Look for the blue parts)\n- Can you see country borders or state lines?\n- Do you think Sunita could make out Pakistan, Nepal, and Burma separately from space?'
                },
                {
                    type: 'highlight',
                    text: '🗺️ Important Discovery: From far away, one can only make out the land and the sea. One cannot see the different countries. Division into countries has been done by us. All the lines on the maps are made by us, they are in our minds. Where are the lines, really?'
                },
                {
                    type: 'text',
                    text: 'Sunita often says, "I wish we all think about this." Country borders, state boundaries - these lines exist only on paper and in our minds. The Earth itself has no such divisions. We are all living together on one beautiful planet!'
                }
            ]
        },

        {
            id: 'moon-observations',
            title: '🌙 Look at the Sky - The Moon and Stars',
            content: [
                {
                    type: 'text',
                    text: 'Have you ever looked carefully at the sky at night? The twinkling stars look magical! And sometimes the moon is silvery and bright, while sometimes it is nowhere to be seen in the black sky.'
                },
                {
                    type: 'activity',
                    title: '🌙 Moon Observation Activity',
                    text: 'Look at the moon tonight and draw what it looks like. Then look and draw again after one week, and then after 15 days. You\'ll notice the moon\'s shape changes!'
                },
                {
                    type: 'text',
                    title: 'Understanding Moon Phases',
                    text: 'The moon doesn\'t rise at the same time every day. It rises about 50 minutes later each day. Sometimes you can even see the moon in the afternoon! The moon\'s shape appears to change over about 30 days - from a thin crescent to full moon and back again.'
                },
                {
                    type: 'list',
                    title: 'Interesting Moon Facts',
                    items: [
                        'The moon doesn\'t make its own light - it reflects the sun\'s light',
                        'Different cultures have festivals related to moon phases (like Eid, Karva Chauth, Purnima)',
                        'You can hide the moon behind a coin! Hold a coin at arm\'s length and close one eye - you can make the moon "disappear" behind it',
                        'The moon is round like a ball, not flat like a coin'
                    ]
                },
                {
                    type: 'text',
                    title: 'Stars in the Sky',
                    text: 'When you look at the night sky for 5 minutes carefully, what can you see? Do you see anything moving? It could be:\n\n- A **star** (stays in one place, twinkles)\n- A **shooting star** (actually a meteorite that catches fire entering Earth\'s atmosphere)\n- A **satellite** (moves steadily across the sky - used for TV, phones, weather reports)'
                },
                {
                    type: 'poem',
                    title: 'Twinkling Stars',
                    text: 'Stars are twinkling in the sky.\nWhy do they twinkle? Tell me why.\nHow many can you see?\n\nSome seem near and some seem far.\nIs there a name for every star?\nHow many can you see?\n\nThey shine so bright in the dark of night!\nWhy do they hide in the morning light?\nHow many can you see?\n\n– Anware Islam'
                },
                {
                    type: 'highlight',
                    text: '⭐ Why don\'t we easily see stars during the day? The sun is so bright that its light drowns out the fainter light of stars. The stars are still there - we just can\'t see them!'
                }
            ]
        },

        {
            id: 'experiments',
            title: '🧪 Fun Gravity Experiments',
            content: [
                {
                    type: 'experiment',
                    title: 'Magic 1 - A Tiny Paper Races a Coin',
                    materials: ['5 rupee coin', 'Small piece of paper (one-fourth size of coin)'],
                    steps: [
                        'Hold the coin in one hand and the paper in the other',
                        'Drop them at the same time. What happened? (The coin falls faster)',
                        'Now place the tiny paper ON the coin and drop them together',
                        'What happened this time? Surprised! (They fall together!)'
                    ],
                    explanation: 'This seems magical! In our daily life, air slows down paper when it falls. But when the paper sits on the coin, the coin "protects" it from air resistance, so they fall at the same speed.'
                },
                {
                    type: 'experiment',
                    title: 'Magic 2 - A Mouse Lifts an Elephant!',
                    materials: [
                        'String (about 2 feet long)',
                        'Small stone',
                        'Bigger stone (lemon-sized)',
                        'Thick roll of paper',
                        'Paper mouse and elephant (to stick on stones)'
                    ],
                    steps: [
                        'Tie the small stone at one end of the string, stick the mouse to it',
                        'Put the string through the roll of paper',
                        'Tie the bigger stone at the other end, stick the elephant to it',
                        'Hold the roll of paper and rotate your hand to make the small stone spin',
                        'Watch what happens - the mouse lifts the elephant!'
                    ],
                    explanation: 'How did this magic happen? When you spin the small stone, the circular motion creates a force that can lift the heavier stone upward - working against gravity!'
                }
            ]
        },

        {
            id: 'sunita-story',
            title: '⭐ Do Your Best and Things Will Work Out!',
            content: [
                {
                    type: 'text',
                    text: 'When Sunita was five years old, she saw pictures of Neil Armstrong landing on the moon in 1969. Like any child, she was fascinated! But Sunita\'s path to space wasn\'t straightforward.'
                },
                {
                    type: 'text',
                    text: '**Sunita\'s Journey:**'
                },
                {
                    type: 'list',
                    items: [
                        'As a young girl, she loved sports and swimming - not studies!',
                        'After high school, she wanted to become a diver but couldn\'t get into that course',
                        'Instead, she became a helicopter pilot',
                        'Later, she discovered that with study and training, she could join the Space Mission',
                        'She worked hard and achieved her dream',
                        'In 2007, Sunita Williams set a new record for the longest space flight by a woman!'
                    ]
                },
                {
                    type: 'highlight',
                    text: '💫 Sunita\'s Message: "If you want something, but you get something else, do not give up. Do your best, and things will work out!"'
                },
                {
                    type: 'text',
                    text: 'When asked what she wants to do in the future, Sunita answered: "I want to become a school teacher! So that I could make children understand how science and maths are closely linked to our lives."'
                },
                {
                    type: 'text',
                    text: '**Remembering Kalpana Chawla:** Sunita came to India to fulfill her friend Kalpana Chawla\'s dream of meeting Indian children. Kalpana was an Indian-American astronaut who tragically died in the Space Shuttle Columbia disaster. Both Kalpana and Sunita inspire millions of children to dream big and reach for the stars!'
                }
            ]
        },

        {
            id: 'understanding-space',
            title: '🔬 What We\'ve Learned',
            content: [
                {
                    type: 'text',
                    text: 'Let\'s review the amazing things we\'ve discovered about Earth, space, and gravity:'
                },
                {
                    type: 'list',
                    items: [
                        '**Earth is Round**: Earth is shaped like a ball (sphere), which we can see from space photos',
                        '**Gravity Pulls Us**: Earth has a special force that pulls everything toward its center - that\'s why we don\'t fall off, even in Argentina!',
                        '**No Up or Down**: There\'s actually no "up" and "down" on Earth - it\'s all relative to where you stand',
                        '**Life in Space is Different**: Without Earth\'s gravity, everything floats - people, food, water, even hair!',
                        '**Borders are Imaginary**: From space, you cannot see country borders - those lines exist only on maps and in our minds',
                        '**Moon Changes Shape**: The moon appears to change shape over 30 days and rises at different times each day',
                        '**Stars Are Always There**: Stars don\'t disappear during the day - the sun\'s bright light just makes them invisible to us',
                        '**Never Give Up**: Like Sunita Williams, if we keep trying and do our best, we can achieve amazing things!'
                    ]
                }
            ]
        }
    ],

    // Interactive demos configuration
    demos: [
        {
            id: 'gravity-simulator',
            title: '⬇️ Gravity Simulator',
            description: 'Drop objects and see how gravity pulls them down - test Earth vs Space!',
            difficulty: 'easy'
        },
        {
            id: 'moon-phases',
            title: '🌙 Moon Phase Tracker',
            description: 'Watch the moon change shape over 30 days and learn about moon phases',
            difficulty: 'medium'
        },
        {
            id: 'earth-viewer',
            title: '🌍 Earth from Space',
            description: 'Explore how Earth looks from space and understand there are no visible borders',
            difficulty: 'easy'
        },
        {
            id: 'space-station',
            title: '🛸 Life in Space Station',
            description: 'Experience floating in zero gravity and learn how astronauts live',
            difficulty: 'medium'
        }
    ],

    // Vocabulary and key terms
    vocabulary: [
        {
            term: 'Gravity',
            definition: 'The force that pulls everything toward the center of Earth (or any large object). This is why things fall down and why we don\'t float away.',
            example: 'Gravity makes a thrown ball come back down instead of flying away into space'
        },
        {
            term: 'Space',
            definition: 'The vast area beyond Earth\'s atmosphere where the sun, moon, stars, and planets exist',
            example: 'Sunita Williams traveled to space in a spacecraft and stayed there for six months'
        },
        {
            term: 'Zero Gravity (Weightlessness)',
            definition: 'A condition in space where objects and people float because they don\'t feel the pull of Earth\'s gravity',
            example: 'In zero gravity, Sunita\'s hair stood up and water floated as blobs'
        },
        {
            term: 'Astronaut',
            definition: 'A person trained to travel and work in space',
            example: 'Sunita Williams and Kalpana Chawla are famous astronauts who went to space'
        },
        {
            term: 'Moon Phases',
            definition: 'The different shapes the moon appears to have as it orbits Earth - from thin crescent to full moon',
            example: 'We celebrate some festivals based on moon phases, like full moon (Purnima) or new moon'
        },
        {
            term: 'Satellite',
            definition: 'An object that orbits (goes around) a planet. The moon is Earth\'s natural satellite. Humans also launch artificial satellites for communication and weather monitoring.',
            example: 'Satellites help us watch TV, use phones, and predict weather'
        },
        {
            term: 'Globe',
            definition: 'A spherical model of Earth showing continents, oceans, and countries',
            example: 'Looking at a globe helps us understand Earth\'s shape and where different countries are located'
        }
    ],

    // Real-world connections
    connections: [
        {
            title: 'Observe the Night Sky',
            description: 'Look at the moon and stars regularly. Track how the moon\'s shape changes over a month!'
        },
        {
            title: 'Visit a Planetarium',
            description: 'If there\'s a planetarium nearby, visit it to learn more about space, stars, and planets'
        },
        {
            title: 'Learn from Role Models',
            description: 'Read about astronauts like Sunita Williams, Kalpana Chawla, Neil Armstrong, and Rakesh Sharma who inspire us to dream big'
        },
        {
            title: 'Understand Our Shared Earth',
            description: 'Remember that country borders exist only on paper - we all share one beautiful planet Earth!'
        }
    ],

    // Summary and key takeaways
    summary: {
        title: 'What We Learned About Earth and Space',
        points: [
            'Earth is round like a ball, and gravity pulls everything toward its center - that\'s why we don\'t fall off',
            'In space, 360 km above Earth, there\'s very little gravity, so everything floats - people, food, water, even hair!',
            'From space, Earth looks beautiful with no visible country borders - divisions are human-made',
            'The moon changes shape over about 30 days and rises at different times each day',
            'Stars are always in the sky, but we can\'t see them during the day because the sun is too bright',
            'Astronauts like Sunita Williams and Kalpana Chawla inspire us to work hard and achieve our dreams',
            'Simple experiments help us understand how gravity works on Earth',
            'Space exploration teaches us that we all share one planet and should live together peacefully'
        ]
    },

    // Additional resources
    resources: [
        'Watch videos of astronauts living in the International Space Station',
        'Visit NASA or ISRO websites to see real photos of Earth from space',
        'Use a globe to understand Earth\'s shape and locate different countries',
        'Keep a moon observation journal for a month and draw what you see',
        'Read books about space explorers and their adventures'
    ]
};

export default sunitaInSpaceContent;
