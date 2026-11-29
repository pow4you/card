import links from "~/conf/links";
import pronouns from "~/conf/pronouns";
import contributions from "~/conf/contributions";
import about from "~/conf/about";
// Projects and research entries are Markdown files in content/projects/ and content/research/

export default defineAppConfig({
    navigation: [
        {path: "/", title: "Home", icon: "ph:house-light", active_icon: "ph:house-bold"},
        {path: "/projects/", title: "Projects", icon: "ph:rocket-launch-light", active_icon: "ph:rocket-launch-bold"},
        {path: "/research/", title: "Research", icon: "ph:flask-light", active_icon: "ph:flask-bold"},
        {path: "/about/", title: "About", icon: "ph:book-open-text-light", active_icon: "ph:book-open-text-bold"},
    ],
    // The navbar's second row ("On this page") lists each page's SectionCards by itself,
    // see components/app/SectionNav.vue

    pronouns : pronouns,
    links : links,
    contributions : contributions,
    about : about,

    ger_host: false
})