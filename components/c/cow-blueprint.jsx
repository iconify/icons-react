import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/wz3nmjd3w.css';
import '../../css/x/x_g19wr0v.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/f/fdgf-lmvn.css';
import '../../css/q/qk31hgi4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco wz3nmjd3w"/><path class="wm-deco x_g19wr0v"/><path class="o7-ag87sb wm-deco"/><path class="fdgf-lmvn wm-k"/><path class="qk31hgi4u wm-a"/></g>`,
		"fallback": "withicons:cow-blueprint",
	});
}

export default Component;
