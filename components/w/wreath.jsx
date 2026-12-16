import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/ql0kinolc.css';
import '../../css/z/zy9tid_7b.css';
import '../../css/w/wjd8doaam.css';
import '../../css/w/wcac9-gwa.css';
import '../../css/h/h2qf0dzdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="ql0kinolc wm-shadow"/><path class="wm-shadow zy9tid_7b"/><path class="wjd8doaam"/><path class="wcac9-gwa"/><path class="h2qf0dzdz"/></g>`,
		"fallback": "withicons-brutal:wreath",
	});
}

export default Component;
