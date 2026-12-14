import Hero from '../sections/Hero';
import SelectedWork from '../sections/SelectedWork';
import ProjectArchive from '../sections/ProjectArchive';
import AboutCapabilities from '../sections/AboutCapabilities';
import ResearchExperience from '../sections/ResearchExperience';
import Contact from '../sections/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <ProjectArchive />
      <AboutCapabilities />
      <ResearchExperience />
      <Contact />
    </>
  );
}
