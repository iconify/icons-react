import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/dy59hto6j.css';
import '../../css/c/c2ge0bcgw.css';
import '../../css/a/a911aju8t.css';
import '../../css/h/hx7svbbes.css';
import '../../css/z/zs2vwub5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="dy59hto6j wm-shadow"/><path class="c2ge0bcgw wm-shadow"/><path class="a911aju8t"/><path class="hx7svbbes"/><path class="zs2vwub5v"/></g>`,
		"fallback": "withicons-brutal:trees",
	});
}

export default Component;
