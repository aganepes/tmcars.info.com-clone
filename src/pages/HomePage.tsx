import Ads from "@/components/atomic/Ads";
import BusinessProfileCard from "@/components/atomic/cards/BusinessProfileCard";
import PostCard from "@/components/atomic/cards/PostCard";
import { NewsCategories } from "@/components/molecules/NewsCategories";
import { postsData, businessProfilesData } from "@/data/cards";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

function Home() {
  const { t } = useTranslation();
  const [activePostCategory, setActivePostCategory] = useState("latest");
  const [posts, setPosts] = useState(postsData.slice(0, 4));

  const handlePostCategory = (id: string) => {
    setActivePostCategory(id);
    const filteredPosts =
      id === "latest" || id === "all"
        ? postsData.slice(0, 4)
        : postsData.filter((post) => post.category === id);
    setPosts(filteredPosts);
  };

  return (
    <div className="p-8 w-full">
      <div>
        <div className="w-full flex flex-wrap gap-6 items-center justify-between mb-8">
          <Link to="/posts/all" className="text-xl font-bold text-foreground">
            {t("home_page.news.title")}
          </Link>
          <NewsCategories
            defaultActiveId={activePostCategory}
            onCategoryChange={handlePostCategory}
          />
        </div>

        {/* news */}
        <div className="grid grid-cols-1 justify-items-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              image={post.image}
              dateText={post.dateText}
              title={post.title}
              link={post.link}
            />
          ))}
        </div>
      </div>

      {/* ads */}
      <Ads/>

      {/* BiznesProfile */}
      <div >
        <h2 className="text-xl font-bold text-foreground mt-4 mb-4">{t('home_page.news.business.title')}</h2>
        <div className="grid grid-cols-1 justify-items-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {businessProfilesData.slice(-4).map((profile) => (
            <BusinessProfileCard
              key={profile.id}
              logo={profile.logo}
              title={profile.title}
              description={profile.description}
              link={profile.link}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
