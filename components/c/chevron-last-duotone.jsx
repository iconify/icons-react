import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w1qxh4_jc.css';
import '../../css/k/kmru18b6o.css';
import '../../css/r/rt8yf3c3r.css';
import '../../css/z/zhjtmfbrj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w1qxh4_jc"/><path class="kmru18b6o"/><path class="rt8yf3c3r"/><path class="zhjtmfbrj"/></g>`,
		"fallback": "kineticons:chevron-last-duotone",
	});
}

export default Component;
