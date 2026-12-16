import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cyutu9jes.css';
import '../../css/j/j0wg9tb9m.css';
import '../../css/w/wr-lsq80i.css';
import '../../css/c/cu_g9ibhd.css';
import '../../css/i/i5s0s420b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="cyutu9jes wm-shadow"/><path class="j0wg9tb9m wm-shadow"/><path class="wr-lsq80i"/><path class="cu_g9ibhd"/><path class="i5s0s420b"/></g>`,
		"fallback": "withicons-brutal:folder-heart",
	});
}

export default Component;
