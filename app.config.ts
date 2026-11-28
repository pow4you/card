import links from "~/conf/links";
import pronouns from "~/conf/pronouns";
import contributions from "~/conf/contributions";
import about from "~/conf/about";
// Projects and research entries are Markdown files in content/projects/ and content/research/

export default defineAppConfig({
    navigation: [
        {path: "/", title: "Home", icon: "ph:house-light", active_icon: "ph:house-bold"},
        {path: "/#Socials", title: "Socials", icon: "ph:heart-light", active_icon: "ph:heart-bold"},
        {path: "/#GitHub", title: "GitHub", icon: "ph:github-logo-light", active_icon: "ph:github-logo-bold"},
        {path: "/projects/", title: "Projects", icon: "ph:rocket-launch-light", active_icon: "ph:rocket-launch-bold"},
        {path: "/research/", title: "Research", icon: "ph:flask-light", active_icon: "ph:flask-bold"},
        {path: "/about/", title: "About", icon: "ph:book-open-text-light", active_icon: "ph:book-open-text-bold"},
    ],

    pronouns : pronouns,
    links : links,
    contributions : contributions,
    about : about,

    ger_host: false
})