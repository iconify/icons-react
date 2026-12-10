import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.idxlb-bnn {
  fill: currentColor;
  d: path("M17.75 2A2.25 2.25 0 0 1 20 4.25v15.5A2.25 2.25 0 0 1 17.75 22H6.25A2.25 2.25 0 0 1 4 19.75V4.25A2.25 2.25 0 0 1 6.25 2zM6.25 3C5.56 3 5 3.56 5 4.25v15.5c0 .69.56 1.25 1.25 1.25h11.5c.69 0 1.25-.56 1.25-1.25V4.25C19 3.56 18.44 3 17.75 3zM8.5 17a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm4 0a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm4 0a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zM12 6a.5.5 0 0 1 .458.3l3.5 8a.5.5 0 0 1-.916.4L13.86 12h-3.72l-1.182 2.7a.5.5 0 0 1-.916-.4l3.5-8l.034-.066A.5.5 0 0 1 12 6m-1.423 5h2.846L12 7.747z");
}
</style><path class="idxlb-bnn"/>`,
		"fallback": "fluent:document-theme-24-light",
	});
}

export default Component;
