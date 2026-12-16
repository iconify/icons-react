import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xx5vh_b4s.css';
import '../../css/o/o2ud0_xvb.css';
import '../../css/f/fidj8yb8t.css';
import '../../css/q/qx2avgb1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow xx5vh_b4s"/><path class="o2ud0_xvb wm-shadow"/><path class="fidj8yb8t"/><path class="qx2avgb1c"/></g>`,
		"fallback": "withicons-brutal:lucky-coin",
	});
}

export default Component;
