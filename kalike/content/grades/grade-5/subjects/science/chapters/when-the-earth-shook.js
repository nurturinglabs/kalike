/**
 * Grade 5 Science - Chapter: When the Earth Shook!
 * Interactive chapter about earthquakes, the 2001 Bhuj earthquake, disaster preparedness, and community resilience
 */

export const whenTheEarthShookContent = {
    chapterId: 'when-the-earth-shook',
    chapterNumber: 9,
    title: 'When the Earth Shook!',
    subject: 'science',
    grade: 5,

    estimatedTime: '25-30 minutes',

    learningObjectives: [
        'Understand what earthquakes are and how they occur',
        'Learn about the 2001 Bhuj earthquake and its impact',
        'Know earthquake safety measures and preparedness',
        'Recognize the importance of community support during disasters',
        'Understand how to help during and after natural disasters'
    ],

    keywords: [
        'earthquake',
        'Bhuj',
        'Gujarat',
        'natural disaster',
        'safety',
        'rescue',
        'community',
        'preparedness',
        'emergency',
        'rebuilding'
    ],

    sections: [
        {
            id: 'jasmas-story',
            title: '😰 Jasma\'s Bad Dream',
            content: [
                {
                    type: 'text',
                    text: 'Meet Jasma, an 11-year-old girl from Kutch, Gujarat. Even six years after the earthquake, she still has bad dreams about that terrible day when the earth shook and her world changed forever.'
                },
                {
                    type: 'story-box',
                    title: '💭 The Nightmare',
                    content: '"Help! Help! Save me! Aaahhh! Ooooww…" There was screaming and shouting everywhere. The ground was shaking and people were running all around. Screaming loudly, I got up. My mother came running and held me tight. It was the same bad dream!'
                },
                {
                    type: 'text',
                    text: 'The earthquake happened on January 26, 2001 - Republic Day. The entire village was gathered at the school ground to watch the parade on TV. Suddenly, the ground started shaking violently.'
                },
                {
                    type: 'warning-box',
                    title: '⚠️ Panic and Confusion',
                    content: 'People were scared and started running here and there. No one knew what was happening and what to do. There was total panic! In just a few minutes, the entire village was flat on the ground.'
                }
            ]
        },
        {
            id: 'the-earthquake',
            title: '🏚️ When Everything Fell Down',
            content: [
                {
                    type: 'text',
                    text: 'The 2001 Bhuj earthquake struck Gujarat on the morning of January 26, 2001, at 8:46 AM. It was one of the most devastating earthquakes in Indian history.'
                },
                {
                    type: 'impact-details',
                    title: '💔 The Devastation',
                    items: [
                        {
                            icon: '🏘️',
                            impact: 'Buildings Destroyed',
                            description: 'Entire villages were flattened. Houses made of stones, mud, and wood collapsed in minutes.'
                        },
                        {
                            icon: '👥',
                            impact: 'Lives Lost',
                            description: 'Thousands of people died. In Jasma\'s village alone, six people died including her grandfather (Nana).'
                        },
                        {
                            icon: '🤕',
                            impact: 'People Injured',
                            description: 'Many thousands were seriously injured. Jasma\'s leg got fractured. The village hospital was also damaged.'
                        },
                        {
                            icon: '🎒',
                            impact: 'Belongings Lost',
                            description: 'All belongings - clothes, pots, grains, food - were trapped under stones, mud, and wood from fallen houses.'
                        }
                    ]
                },
                {
                    type: 'highlight-box',
                    title: '🆘 Immediate Priorities',
                    content: 'At that time everyone thought of two things: (1) To save people who were trapped, and (2) To treat the injured. Even though the village hospital was damaged, the doctor treated people with help from villagers.'
                }
            ]
        },
        {
            id: 'aftermath',
            title: '😢 Days of Grief and Fear',
            content: [
                {
                    type: 'text',
                    text: 'The entire village was sad and disturbed. Jasma\'s mother wept all the time after losing her father. Seeing her mother cry, Jasma also cried. The grief was overwhelming.'
                },
                {
                    type: 'challenge-box',
                    title: '❄️ Living Without Shelter',
                    content: 'Imagine being without a house in the cold winter! Fear and cold kept people awake at nights. They were constantly worried that there might be another earthquake. There was nowhere safe to sleep.'
                },
                {
                    type: 'text',
                    text: 'But in this darkness, the community\'s spirit began to shine. Motabapu, the village sarpanch (head), stepped forward to help everyone.'
                },
                {
                    type: 'success-box',
                    title: '🤝 Community Comes Together',
                    content: 'Motabapu\'s house was not much damaged. He gave rice and wheat to everyone from his godown (storage). For many days, village women cooked food together at his house and fed everyone. The community supported each other!'
                }
            ]
        },
        {
            id: 'help-arrives',
            title: '🚑 Help from Far and Wide',
            content: [
                {
                    type: 'text',
                    text: 'For days after the earthquake, people from cities kept coming to see what had happened. They brought essential supplies and support.'
                },
                {
                    type: 'grid',
                    columns: 2,
                    items: [
                        {
                            icon: '🍲',
                            title: 'Food',
                            description: 'People brought food supplies for the hungry villagers'
                        },
                        {
                            icon: '💊',
                            title: 'Medicines',
                            description: 'Medical supplies to treat the injured'
                        },
                        {
                            icon: '👕',
                            title: 'Clothes',
                            description: 'New clothes to replace what was lost. The clothes were very different from what villagers usually wore!'
                        },
                        {
                            icon: '⛺',
                            title: 'Tents',
                            description: 'Plastic tents for temporary shelter, though staying in them during cold winter was difficult'
                        }
                    ]
                },
                {
                    type: 'text',
                    text: 'Different groups of people came to help in various ways:'
                },
                {
                    type: 'helpers-list',
                    helpers: [
                        {
                            type: 'Scientists',
                            role: 'Studied which areas have more chances of earthquakes in the future'
                        },
                        {
                            type: 'Engineers & Architects',
                            role: 'Showed special house designs that would not get damaged much in earthquakes'
                        },
                        {
                            type: 'Voluntary Groups',
                            role: 'Helped put up tents and provided various supplies'
                        },
                        {
                            type: 'Army Jawans',
                            role: 'Helped in rescue operations and maintaining order'
                        },
                        {
                            type: 'Fire Brigade',
                            role: 'Reached within an hour and started rescue work with local people'
                        }
                    ]
                }
            ]
        },
        {
            id: 'rebuilding',
            title: '🏗️ Rebuilding the Village',
            content: [
                {
                    type: 'text',
                    text: 'The villagers had to make an important decision about rebuilding their homes. Engineers and architects showed them special earthquake-resistant designs.'
                },
                {
                    type: 'highlight-box',
                    title: '💡 A Smart Compromise',
                    content: 'The villagers were afraid that if outsiders built their houses, the village would not look like their old village. So they decided to build their own houses WITH the engineers\' help and suggestions. The volunteer groups would build the village school.'
                },
                {
                    type: 'text',
                    text: 'The entire community worked together to rebuild their village:'
                },
                {
                    type: 'process',
                    title: 'How They Rebuilt',
                    steps: [
                        {
                            step: 1,
                            title: 'Gathering Materials',
                            description: 'Some people dug and brought clay from the pond'
                        },
                        {
                            step: 2,
                            title: 'Making Walls',
                            description: 'Mixed clay with cow dung and made large cakes. Put these on one another to make walls'
                        },
                        {
                            step: 3,
                            title: 'Decorating',
                            description: 'Whitewashed walls and decorated with beautiful designs and small pieces of mirrors'
                        },
                        {
                            step: 4,
                            title: 'Roofing',
                            description: 'Put up thatched roofs'
                        },
                        {
                            step: 5,
                            title: 'The Result',
                            description: 'Now Jasma\'s house shines like a diamond in the dark night!'
                        }
                    ]
                },
                {
                    type: 'success-box',
                    title: '🌟 Better and Safer',
                    content: 'The new houses were built using earthquake-resistant techniques suggested by engineers, making them safer than before. If there\'s another earthquake, these houses will not get damaged as much!'
                }
            ]
        },
        {
            id: 'bhuj-earthquake-facts',
            title: '📰 The Bhuj Earthquake: Facts and Figures',
            content: [
                {
                    type: 'text',
                    text: 'The Bhuj earthquake was one of the deadliest earthquakes to strike India. Here are the facts from news reports:'
                },
                {
                    type: 'fact-cards',
                    title: 'Key Facts',
                    facts: [
                        {
                            label: 'Date & Time',
                            value: 'January 26, 2001, 8:46 AM',
                            detail: 'Republic Day morning'
                        },
                        {
                            label: 'Location',
                            value: 'Bhuj, Kutch, Gujarat',
                            detail: 'Epicenter near Bhuj'
                        },
                        {
                            label: 'Deaths',
                            value: 'Over 13,000 people',
                            detail: 'Thousands more injured'
                        },
                        {
                            label: 'Buildings Collapsed',
                            value: '150+ in Ahmedabad alone',
                            detail: 'Including multi-storeyed buildings'
                        },
                        {
                            label: 'Damage',
                            value: 'Almost no building without cracks',
                            detail: 'Entire villages flattened'
                        },
                        {
                            label: 'Response',
                            value: 'Help from across India and abroad',
                            detail: 'Massive rescue operations'
                        }
                    ]
                },
                {
                    type: 'info-box',
                    title: '📺 TV Report Extract',
                    content: '"At least a thousand people are feared dead in the earthquake that struck Gujarat this morning. By evening, around 250 bodies have been removed from buildings. It is feared that several thousand people may still be trapped. The situation in Bhuj is even worse. People are running around in shock and panic."'
                }
            ]
        },
        {
            id: 'earthquake-safety',
            title: '🛡️ What to Do During an Earthquake',
            content: [
                {
                    type: 'text',
                    text: 'People from volunteer groups taught children in Jasma\'s school what to do if there\'s an earthquake. These safety measures can save lives!'
                },
                {
                    type: 'safety-rules',
                    title: '⚠️ Earthquake Safety Steps',
                    rules: [
                        {
                            rule: 'If possible, leave the house and go to an open ground',
                            why: 'Open spaces are safest - nothing can fall on you there',
                            icon: '🏃'
                        },
                        {
                            rule: 'If you cannot go outside, lie down under a strong table',
                            why: 'A sturdy table can protect you from falling debris',
                            icon: '🪑'
                        },
                        {
                            rule: 'Hold on tightly to the table legs',
                            why: 'So the table doesn\'t slip away during shaking',
                            icon: '✊'
                        },
                        {
                            rule: 'Wait until the shaking stops',
                            why: 'Don\'t move during shaking - falling objects are dangerous',
                            icon: '⏱️'
                        },
                        {
                            rule: 'Stay away from windows and heavy objects',
                            why: 'Glass can shatter and heavy things can fall',
                            icon: '🪟'
                        }
                    ]
                },
                {
                    type: 'warning-box',
                    title: '🚫 What NOT to Do',
                    content: 'Don\'t panic and run randomly. Don\'t use elevators. Don\'t stand near tall buildings or under things that can fall. Don\'t light matches or candles (risk of gas leaks).'
                }
            ]
        },
        {
            id: 'community-importance',
            title: '👨‍👩‍👧‍👦 Why Community Matters',
            content: [
                {
                    type: 'text',
                    text: 'Jasma\'s story shows us how important it is to live in a community and help each other, especially during difficult times.'
                },
                {
                    type: 'highlight-box',
                    title: '🤔 Imagine Living Alone',
                    content: 'Imagine living in a place where there were no other houses or people around. Whom would you play with? With whom would you celebrate festivals and special days? Would you feel scared? Who would help you if something bad happened?'
                },
                {
                    type: 'text',
                    text: 'During disasters, communities provide:'
                },
                {
                    type: 'checklist',
                    items: [
                        'Immediate rescue - neighbors help pull people out of collapsed buildings',
                        'Food and shelter - sharing resources like Motabapu did',
                        'Emotional support - comforting each other during grief',
                        'Collective strength - working together to rebuild',
                        'Shared knowledge - teaching each other safety measures',
                        'Company and security - not feeling alone during fearful nights'
                    ]
                }
            ]
        },
        {
            id: 'other-disasters',
            title: '🌪️ Other Natural Disasters',
            content: [
                {
                    type: 'text',
                    text: 'Earthquakes are one type of natural disaster. There are several others that can affect people\'s lives:'
                },
                {
                    type: 'grid',
                    columns: 3,
                    items: [
                        {
                            icon: '🌊',
                            title: 'Floods',
                            description: 'When rivers overflow and water covers land. Houses go underwater, crops are destroyed.'
                        },
                        {
                            icon: '🔥',
                            title: 'Fire',
                            description: 'Uncontrolled fires can destroy homes, forests, and entire neighborhoods.'
                        },
                        {
                            icon: '🌀',
                            title: 'Cyclones',
                            description: 'Strong storms with powerful winds that can damage coastal areas.'
                        },
                        {
                            icon: '☀️',
                            title: 'Drought',
                            description: 'When there\'s no rain for long periods. Crops fail and there can be water shortage.'
                        },
                        {
                            icon: '🌊',
                            title: 'Tsunami',
                            description: 'Giant ocean waves caused by underwater earthquakes. Can devastate coastal areas.'
                        },
                        {
                            icon: '⛰️',
                            title: 'Landslides',
                            description: 'When rocks and soil slide down mountains, burying things below.'
                        }
                    ]
                },
                {
                    type: 'info-box',
                    title: '💡 Did You Know?',
                    content: 'If there is a drought (no rain), crops can fail. But food can be brought from other places so there\'s no famine. Famine means people don\'t have food and may die of hunger. Good planning and community support can prevent famines even during droughts.'
                }
            ]
        },
        {
            id: 'preparedness',
            title: '📋 Being Prepared for Emergencies',
            content: [
                {
                    type: 'text',
                    text: 'Being prepared can save lives! Here\'s what you and your family should know and do:'
                },
                {
                    type: 'emergency-contacts',
                    title: '📞 Important Emergency Numbers',
                    contacts: [
                        { service: 'Fire Station', number: '101' },
                        { service: 'Police', number: '100' },
                        { service: 'Ambulance', number: '102' },
                        { service: 'Disaster Management', number: '108' },
                        { service: 'National Emergency', number: '112' }
                    ],
                    note: 'Know the addresses and phone numbers of nearby hospitals, fire stations, and police stations!'
                },
                {
                    type: 'highlight-box',
                    title: '🎒 Emergency Kit',
                    content: 'Every family should have an emergency kit ready with: drinking water, dry food that lasts long, first aid supplies, flashlight with extra batteries, important medicines, important documents in waterproof bag, mobile phone with charger, some cash, and a whistle to call for help.'
                },
                {
                    type: 'text',
                    text: 'Schools should conduct earthquake drills where children practice what to do. This helps everyone stay calm and act correctly when a real earthquake happens!'
                }
            ]
        },
        {
            id: 'helping-others',
            title: '❤️ How to Help During Disasters',
            content: [
                {
                    type: 'text',
                    text: 'When disasters strike, many different people and groups can help in different ways:'
                },
                {
                    type: 'helpers-table',
                    title: 'Who Helps and How',
                    rows: [
                        { who: 'Rescue Dogs', how: 'Smell out where people are lying trapped under rubble' },
                        { who: 'Doctors & Nurses', how: 'Treat injured people and prevent disease outbreaks' },
                        { who: 'Engineers', how: 'Assess which buildings are safe and design earthquake-resistant structures' },
                        { who: 'Army & Police', how: 'Maintain order, provide security, and help in rescue operations' },
                        { who: 'Volunteers', how: 'Distribute food, water, clothes, and set up temporary shelters' },
                        { who: 'Neighbors', how: 'Immediate rescue, sharing food and shelter, emotional support' }
                    ]
                },
                {
                    type: 'success-box',
                    title: '🌟 Even Small Help Matters',
                    content: 'You don\'t have to be a grown-up or an expert to help! Even children can: comfort scared younger children, help distribute food and water, keep the area clean, follow safety instructions, and most importantly - show kindness to people who are suffering.'
                }
            ]
        }
    ],

    demos: [
        {
            id: 'earthquake-simulator',
            title: '🏚️ Earthquake Simulator',
            description: 'Experience how buildings shake during earthquakes of different strengths'
        },
        {
            id: 'safety-drill',
            title: '🛡️ Earthquake Safety Drill',
            description: 'Practice earthquake safety measures in an interactive game'
        },
        {
            id: 'disaster-response',
            title: '🚑 Disaster Response Game',
            description: 'Learn about rescue operations and helping earthquake victims'
        },
        {
            id: 'building-design',
            title: '🏗️ Build Earthquake-Safe Houses',
            description: 'Design houses that can withstand earthquakes'
        }
    ],

    vocabulary: [
        {
            term: 'Earthquake',
            definition: 'A sudden shaking of the ground caused by movements deep inside the Earth. Can cause buildings to collapse and is very dangerous.'
        },
        {
            term: 'Sarpanch',
            definition: 'The elected head or leader of a village in India. Motabapu was the sarpanch in Jasma\'s village.'
        },
        {
            term: 'Rescue',
            definition: 'To save someone from a dangerous or difficult situation, like pulling people out from under collapsed buildings.'
        },
        {
            term: 'Disaster',
            definition: 'A sudden event that causes great damage or loss of life, like earthquakes, floods, or cyclones.'
        },
        {
            term: 'Emergency',
            definition: 'A serious, unexpected situation requiring immediate action, like an earthquake or fire.'
        },
        {
            term: 'Drought',
            definition: 'A long period without rain. Crops can fail and there can be water shortage.'
        },
        {
            term: 'Famine',
            definition: 'When people don\'t have enough food and may die of hunger. Can happen during severe drought if food isn\'t brought from elsewhere.'
        },
        {
            term: 'Volunteer',
            definition: 'Someone who helps others without being paid, out of kindness and wanting to help.'
        },
        {
            term: 'Community',
            definition: 'A group of people living in the same area who help and support each other.'
        },
        {
            term: 'Preparedness',
            definition: 'Being ready for something before it happens. Having emergency kits and knowing what to do makes you prepared for disasters.'
        }
    ],

    relatedTopics: [
        'Plate tectonics and how earthquakes happen',
        'Disaster management in India',
        'Building earthquake-resistant structures',
        'Community resilience and cooperation',
        'Other natural disasters'
    ]
};

export default whenTheEarthShookContent;
