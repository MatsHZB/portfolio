export interface ProjectPicture {
  url: string
  sourceSet: string
}

export interface Project {
  id: string
  title: string
  technologies: string[]
  description: string
  details: string
  picture: ProjectPicture
  lightThemePicture?: ProjectPicture
  imageDescription: string
  imageWidth: number
  imageHeight: number
  githubUrl: string | null
  demoUrl: string | null
}
