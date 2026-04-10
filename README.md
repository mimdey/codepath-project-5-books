# Web Development Project 6 - TV Show Dashboard

Submitted by: **Mim Dey**

This web app: A TV show dashboard that allows users to explore shows using a public API. Users can search and filter shows, view summary statistics, analyze data through charts, and click on any show to view a detailed page with more information.

Time spent: **8** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Clicking on an item in the list view displays more details about it**
  - Clicking on an item in the dashboard list navigates to a detail view for that item
  - Detail view includes extra information about the item not included in the dashboard view
  - The same sidebar is displayed in detail view as in dashboard view
  - *To ensure an accurate grade, your sidebar **must** be viewable when showing the details view in your recording.*

- [x] **Each detail view of an item has a direct, unique URL link to that item’s detail view page**
  - *To ensure an accurate grade, the URL/address bar of your web browser **must** be viewable in your recording.*

- [x] **The app includes at least two unique charts developed using the fetched data that tell an interesting story**
  - At least two charts are incorporated into the dashboard view of the site
  - Each chart describes a different aspect of the dataset


The following **optional** features are implemented:

- [x] The site’s customized dashboard contains more content that explains what is interesting about the data 
  - Sidebar includes descriptions and suggestions for exploring the data
- [ ] The site allows users to toggle between different data visualizations
  - User should be able to use some mechanism to toggle between displaying and hiding visualizations 

  
The following **additional** features are implemented:

* [x] Background image added for improved UI design
* [x] Search and filter features from Part 1 integrated into dashboard
* [x] Styled detail page with additional layout and information
* [x] Not Found page for invalid routes

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<div>
    <a href="https://www.loom.com/share/13e95c1e16944c5b9a8acf479d00dd85">
      <p>codepath-project-5-books - 10 April 2026 - Watch Video</p>
    </a>
    <a href="https://www.loom.com/share/13e95c1e16944c5b9a8acf479d00dd85">
      <img style="max-width:300px;" src="https://cdn.loom.com/sessions/thumbnails/13e95c1e16944c5b9a8acf479d00dd85-59dce75a330a1a6f-full-play.gif#t=0.1">
    </a>
  </div>

GIF created with *Loom*

## Notes

One challenge was setting up React Router correctly so that each show had its own unique detail page while maintaining the same sidebar layout. Another challenge was integrating charts with dynamic data and ensuring they updated correctly when filters were applied.

## License
Copyright [2026] [Mim Dey]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
