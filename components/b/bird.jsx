import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wj1mul2ge.css';
import '../../css/e/eoch7bbbp.css';
import '../../css/s/sup-cen7f.css';
import '../../css/x/xbhpxzqze.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wj1mul2ge wm-shadow"/><path class="eoch7bbbp wm-shadow"/><path class="sup-cen7f"/><path class="xbhpxzqze"/></g>`,
		"fallback": "withicons-brutal:bird",
	});
}

export default Component;
