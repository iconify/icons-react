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
		"content": `<style>.vtkcxmbhn {
  fill: currentColor;
  d: path("M14 11.5a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 11.5V6h12zM8.5 10a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1zm-3-2a.5.5 0 0 0 0 1H9a.5.5 0 0 0 0-1zm6-6A2.5 2.5 0 0 1 14 4.5V5H2v-.5A2.5 2.5 0 0 1 4.5 2z");
}
</style><path class="vtkcxmbhn"/>`,
		"fallback": "fluent:calendar-schedule-16-filled",
	});
}

export default Component;
