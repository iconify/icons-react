import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.f42s8y_hn {
  fill: currentColor;
  d: path("M14 6v5.5a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 11.5V6zm-6 4a.748.748 0 1 0 0 1.497A.748.748 0 0 0 8 10m2.748 0a.748.748 0 1 0 0 1.497a.748.748 0 0 0 0-1.497m.752-8A2.5 2.5 0 0 1 14 4.5V5H2v-.5A2.5 2.5 0 0 1 4.5 2z");
}
</style><path class="f42s8y_hn"/>`,
		"fallback": "fluent:calendar-two-dots-16-filled",
	});
}

export default Component;
