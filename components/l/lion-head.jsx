import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k51khmjah.css';
import '../../css/x/xjbv0y2_d.css';
import '../../css/w/wz9fm9b4o.css';
import '../../css/k/kyjrakseb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k51khmjah"/><circle class="xjbv0y2_d"/><path class="wm-a wz9fm9b4o"/><path class="kyjrakseb"/></g>`,
		"fallback": "withicons:lion-head",
	});
}

export default Component;
