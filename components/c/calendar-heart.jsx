import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eozz8yb6f.css';
import '../../css/w/wy_vpedxn.css';
import '../../css/h/hdvx3nbse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="eozz8yb6f"/><path class="wy_vpedxn"/><path class="hdvx3nbse"/></g>`,
		"fallback": "kubai-line:calendar-heart",
	});
}

export default Component;
