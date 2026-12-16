import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/q3enxi26r.css';
import '../../css/a/a601jwkvg.css';
import '../../css/c/c-dsr8byf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="q3enxi26r wm-shadow"/><path class="a601jwkvg wm-shadow"/><path class="c-dsr8byf"/></g>`,
		"fallback": "withicons-brutal:a-arrow-down",
	});
}

export default Component;
