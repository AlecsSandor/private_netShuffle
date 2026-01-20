import classes from "./styles.module.scss";
import { FeedPost } from "./FeedPost/";
import { FeedItem } from "../../types/";
import { useState, useEffect } from "react";
import { fetchFeedItems } from "../../networkComponents/Mongo";


const FEED_ITEMS: FeedItem[] = [
  // {
  //   id: "1",
  //   username: "alex",
  //   avatar: "https://i.pravatar.cc/150?img=1",
  //   content: [
  //     { type: "largeTitle", data: { text: "A new beginning" } },
  //     {
  //       type: "caption",
  //       data: {
  //         text:
  //           "Sometimes all it takes is one small step to completely change direction.",
  //       },
  //     },
  //     {
  //       type: "image",
  //       data: {
  //         src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "21",
  //   username: "noah",
  //   avatar: "https://i.pravatar.cc/150?img=21",
  //   content: [
  //     {
  //       type: "textCarousel",
  //       data: {
  //         items: [
  //           {
  //             image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  //             title: "Slow Down",
  //             caption:
  //               "Taking time to pause during the day can significantly improve clarity and reduce stress.",
  //           },
  //           {
  //             image: "https://images.unsplash.com/photo-1493244040629-496f6d136cc3",
  //             title: "Nature Walks",
  //             caption:
  //               "Even a short walk outside helps reset your nervous system and boost creativity.",
  //           },
  //           {
  //             image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  //             title: "Evening Reflection",
  //             caption:
  //               "Reviewing your day before sleep allows you to end it with intention and gratitude.",
  //           },
  //         ],
  //       },
  //     },
  //   ],
  // },


  // {
  //   id: "19",
  //   username: "aria",
  //   avatar: "https://i.pravatar.cc/150?img=19",
  //   content: [
  //     {
  //       type: "textCarousel",
  //       data: {
  //         items: [
  //           {
  //             title: "Morning Rituals",
  //             caption:
  //               "Starting the day with a clear intention helps set a productive tone. Make a list, prioritize, and breathe.",
  //           },
  //           {
  //             title: "Hydration is Key",
  //             caption:
  //               "Drinking water first thing in the morning jumpstarts metabolism and clears your mind.",
  //           },
  //           {
  //             title: "Daily Journaling",
  //             caption:
  //               "Spend 5 minutes reflecting on yesterday, setting goals for today, and noting anything you're grateful for.",
  //           },
  //         ],
  //       },
  //     },
  //     {
  //       type: "imageCarousel",
  //       data: {
  //         images: [
  //           "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  //           "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  //           "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  //         ],
  //       },
  //     },
  //   ],
  // },


  // {
  //   id: "18",
  //   username: "violet",
  //   avatar: "https://i.pravatar.cc/150?img=18",
  //   content: [
  //     {
  //       type: "textCarousel",
  //       data: {
  //         items: [
  //           {
  //             title: "Mindful Mornings",
  //             caption:
  //               "Starting the day with 10 minutes of meditation can improve focus and calm your mind.",
  //           },
  //           {
  //             title: "Healthy Breakfast",
  //             caption:
  //               "A nutritious breakfast rich in proteins and fiber sets the tone for a productive day.",
  //           },
  //           {
  //             title: "Daily Reflection",
  //             caption:
  //               "Writing down your thoughts and priorities before bed helps to reset and plan for tomorrow.",
  //           },
  //         ],
  //       },
  //     },
  //   ],
  // },


  // {
  //   id: "13",
  //   username: "marco",
  //   avatar: "https://i.pravatar.cc/150?img=13",
  //   content: [
  //     {
  //       type: "imageCarousel",
  //       data: {
  //         images: [
  //           "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  //           "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13",
  //           "https://images.unsplash.com/photo-1500534314209-a26db0f5d06b",
  //         ],
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "15",
  //   username: "leo",
  //   avatar: "https://i.pravatar.cc/150?img=15",
  //   content: [
  //     {
  //       type: "largeTitle",
  //       data: { text: "Notes from the road" },
  //     },
  //     {
  //       type: "imageCarousel",
  //       data: {
  //         images: [
  //           "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  //           "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  //         ],
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "16",
  //   username: "ivy",
  //   avatar: "https://i.pravatar.cc/150?img=16",
  //   content: [
  //     {
  //       type: "mediumTitle",
  //       data: { text: "Three reminders" },
  //     },
  //     {
  //       type: "textCarousel",
  //       data: {
  //         variant: "caption",
  //         items: [
  //           "Rest is productive.",
  //           "Clarity beats speed.",
  //           "Small wins matter.",
  //         ],
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "17",
  //   username: "noah",
  //   avatar: "https://i.pravatar.cc/150?img=17",
  //   content: [
  //     {
  //       type: "imageCarousel",
  //       data: {
  //         images: [
  //           "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  //           "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  //         ],
  //       },
  //     },
  //     {
  //       type: "caption",
  //       data: {
  //         text: "Sometimes one frame isn’t enough.",
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "2",
  //   username: "jane",
  //   avatar: "https://i.pravatar.cc/150?img=2",
  //   content: [
  //     {
  //       type: "imageCarousel",
  //       data: {
  //         images: [
  //           "https://images.unsplash.com/photo-1520975922284-7b9586b19f91",
  //           "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  //           "https://images.unsplash.com/photo-1500534314209-a26db0f5d06b",
  //         ],
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "3",
  //   username: "sam",
  //   avatar: "https://i.pravatar.cc/150?img=3",
  //   content: [
  //     {
  //       type: "mediumTitle",
  //       data: { text: "Quick update" },
  //     },
  //     {
  //       type: "caption",
  //       data: {
  //         text:
  //           "Shipping went out today. Thanks to everyone who gave early feedback.",
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "4",
  //   username: "lisa",
  //   avatar: "https://i.pravatar.cc/150?img=4",
  //   content: [
  //     {
  //       type: "largeTitle",
  //       data: {
  //         text: "Design is not just what it looks like",
  //       },
  //     },
  //     {
  //       type: "mediumTitle",
  //       data: {
  //         text: "It’s how it works.",
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "5",
  //   username: "michael",
  //   avatar: "https://i.pravatar.cc/150?img=5",
  //   content: [
  //     {
  //       type: "image",
  //       data: {
  //         src: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  //       },
  //     },
  //     {
  //       type: "caption",
  //       data: {
  //         text: "Early morning in the mountains. No filters.",
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "6",
  //   username: "nina",
  //   avatar: "https://i.pravatar.cc/150?img=6",
  //   content: [
  //     {
  //       type: "mediumTitle",
  //       data: {
  //         text: "What I learned this week",
  //       },
  //     },
  //     {
  //       type: "caption",
  //       data: {
  //         text:
  //           "Progress compounds quietly. Most of the time, it doesn’t feel like anything is happening — until suddenly it does.",
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "7",
  //   username: "daniel",
  //   avatar: "https://i.pravatar.cc/150?img=7",
  //   content: [
  //     {
  //       type: "largeTitle",
  //       data: {
  //         text: "Shipping beats perfection",
  //       },
  //     },
  //     {
  //       type: "image",
  //       data: {
  //         src: "https://images.unsplash.com/photo-1550439062-609e1531270e",
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "8",
  //   username: "sophie",
  //   avatar: "https://i.pravatar.cc/150?img=8",
  //   content: [
  //     {
  //       type: "caption",
  //       data: {
  //         text:
  //           "A short note, but an important one. Take breaks before you think you need them.",
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "9",
  //   username: "tom",
  //   avatar: "https://i.pravatar.cc/150?img=9",
  //   content: [
  //     {
  //       type: "imageCarousel",
  //       data: {
  //         images: [
  //           "https://images.unsplash.com/photo-1495567720989-cebdbdd97913",
  //           "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  //         ],
  //       },
  //     },
  //     {
  //       type: "mediumTitle",
  //       data: {
  //         text: "Weekend experiments",
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "10",
  //   username: "emma",
  //   avatar: "https://i.pravatar.cc/150?img=10",
  //   content: [
  //     {
  //       type: "largeTitle",
  //       data: {
  //         text:
  //           "Building systems that scale means thinking beyond today’s problems",
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "11",
  //   username: "oliver",
  //   avatar: "https://i.pravatar.cc/150?img=11",
  //   content: [
  //     {
  //       type: "image",
  //       data: {
  //         src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  //       },
  //     },
  //     {
  //       type: "mediumTitle",
  //       data: {
  //         text: "Solitude",
  //       },
  //     },
  //     {
  //       type: "caption",
  //       data: {
  //         text:
  //           "There’s clarity in stepping away from noise, even briefly.",
  //       },
  //     },
  //   ],
  // },

  // {
  //   id: "12",
  //   username: "harper",
  //   avatar: "https://i.pravatar.cc/150?img=12",
  //   content: [
  //     {
  //       type: "mediumTitle",
  //       data: {
  //         text: "Tiny wins",
  //       },
  //     },
  //     {
  //       type: "caption",
  //       data: {
  //         text:
  //           "Refactored one component. Wrote one test. Closed one loop. Enough for today.",
  //       },
  //     },
  //   ],
  // },
];


export const Feed = () => {

  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeed() {
      try {
        //const res = await fetch("https://tough-bedbug-crack.ngrok-free.app/netshuffle/api/feed"); // Calls your backend route
        const res = await fetch("https://tough-bedbug-crack.ngrok-free.app/netshuffle/api/feed", {
          headers: {
            "ngrok-skip-browser-warning": "true"
          }
        });
          //.then(res => res.json())
          //.then(data => console.log(data));
        const data = await res.json();
        console.log(data)
        // Map Mongo documents to FeedItem type
        const items: FeedItem[] = data.map((doc: any) => ({
          id: doc._id,
          username: doc.username || "curated",
          avatar: doc.avatar || "https://i.pravatar.cc/150?img=1",
          content: doc.content || [],
          site: doc.site || { homepage: "unknown", favicon: "" },
          date_created: doc.date_created || "",
        }));

        setFeedItems(items);
      } catch (err) {
        console.error("Error loading feed:", err);
      } finally {
        setLoading(false);
      }
    }
    setFeedItems(FEED_ITEMS)
    loadFeed();
  }, []);

  return (
    <div className={classes.FeedWrapper}>
      {/* Top fade */}
      <div className={`${classes.Fade} ${classes.top}`} />

      <div className={classes.Feed}>
        <div className={classes.spacer}></div>
        {feedItems.map((item) => (
          <FeedPost key={item.id} post={item} />
        ))}
      </div>

      {/* Bottom fade */}
      <div className={`${classes.Fade} ${classes.bottom}`} />
    </div>
  );
};
