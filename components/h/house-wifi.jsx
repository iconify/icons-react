import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zby4q2ppn.css';
import '../../css/u/uj7yo4ubo.css';
import '../../css/m/ms923h_zs.css';
import '../../css/g/gu--8gbxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow zby4q2ppn"/><path class="uj7yo4ubo wm-shadow"/><path class="ms923h_zs"/><path class="gu--8gbxs"/></g>`,
		"fallback": "withicons-brutal:house-wifi",
	});
}

export default Component;
