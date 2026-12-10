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
		"content": `<style>.xfb6q_m8r {
  fill: currentColor;
  d: path("M11.25 1c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 11.25 15h-6.5A1.75 1.75 0 0 1 3 13.25V2.75C3 1.784 3.784 1 4.75 1zM5.5 11.5a.5.5 0 0 0-.5.5v.5a.5.5 0 0 0 .5.5H6a.5.5 0 0 0 .5-.5V12a.5.5 0 0 0-.5-.5zm2.25 0a.5.5 0 0 0-.5.5v.5a.5.5 0 0 0 .5.5h.5a.5.5 0 0 0 .5-.5V12a.5.5 0 0 0-.5-.5zm2.25 0a.5.5 0 0 0-.5.5v.5a.5.5 0 0 0 .5.5h.5a.5.5 0 0 0 .5-.5V12a.5.5 0 0 0-.5-.5zm-2-8a.5.5 0 0 0-.42.23l-.035.063l-2.5 5.5a.5.5 0 0 0 .91.414L6.731 8H9.27l.776 1.707a.5.5 0 0 0 .91-.414l-2.5-5.5A.5.5 0 0 0 8 3.5M8.814 7H7.186L8 5.208z");
}
</style><path class="xfb6q_m8r"/>`,
		"fallback": "fluent:document-theme-16-filled",
	});
}

export default Component;
