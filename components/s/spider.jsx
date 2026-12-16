import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/lcx2l6uel.css';
import '../../css/n/nyp2sdb7e.css';
import '../../css/h/h147yobbv.css';
import '../../css/f/f_ifujbnw.css';
import '../../css/d/d-m7c2_sj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="lcx2l6uel wm-shadow"/><path class="nyp2sdb7e wm-shadow"/><path class="h147yobbv"/><path class="f_ifujbnw"/><path class="d-m7c2_sj wm-s"/></g>`,
		"fallback": "withicons-brutal:spider",
	});
}

export default Component;
