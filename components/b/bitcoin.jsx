import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/r7o0iibvn.css';
import '../../css/x/xh2knkjiw.css';
import '../../css/x/xy2nh8bhq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="r7o0iibvn wm-shadow"/><path class="wm-shadow xh2knkjiw"/><path class="xy2nh8bhq"/></g>`,
		"fallback": "withicons-brutal:bitcoin",
	});
}

export default Component;
