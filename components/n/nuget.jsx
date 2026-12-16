import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.sujyiib6r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.19 6.04c-2.099.268-3.32 2.502-2.39 4.41c.737 1.524 2.367 1.851 3.295 1.678A3.085 3.085 0 0 0 11.5 8.194c-.495-1.622-2.08-2.312-3.31-2.154m13.74 6.702c-4.227.361-8.06 3.491-8.666 8.626c-.03.252-.044 11.15-.015 11.64c.252 4.436 3.604 8.391 8.562 8.93c.18.018 11.31.113 12.51-.052c4.357-.606 7.51-4.087 8.069-7.996c.174-4.086.133-8.199.084-12.29c-.137-2.045-.876-3.894-2.198-5.495c-.595-.722-2.51-2.738-5.736-3.265c-4.187-.206-8.413-.166-12.61-.093zm-.837 4.337a3.87 3.87 0 0 1 2.994 2.554c.597 1.758-.191 3.311-1.019 4.064c-.745.678-1.631 1.028-2.611 1.028c-2.076 0-3.614-1.554-3.84-3.394a5 5 0 0 1 .009-.973c.24-1.75 1.622-3.097 3.394-3.312c.23-.028.835-.009 1.074.033zm12.39 9.493a6.1 6.1 0 0 1 3.546 1.711c2.864 2.795 2.297 7.384-.835 9.506c-4.084 2.771-9.633-.177-9.627-5.108c.003-3.124 2.369-5.829 5.659-6.136a9 9 0 0 1 1.256.027z");
}
</style><path class="sujyiib6r"/>`,
		"fallback": "arcticons:nuget",
	});
}

export default Component;
