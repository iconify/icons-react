import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/l_b0ipnkq.css';
import '../../css/c/ciwatgsvt.css';
import '../../css/k/kql14tb7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="l_b0ipnkq wm-shadow"/><path class="ciwatgsvt wm-shadow"/><path class="kql14tb7t"/></g>`,
		"fallback": "withicons-brutal:atom",
	});
}

export default Component;
