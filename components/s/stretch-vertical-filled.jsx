import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ugwfap3po.css';
import '../../css/k/kwxigrrhn.css';
import '../../css/w/wm8-z7bch.css';
import '../../css/t/t80m7ybvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ugwfap3po"/><path class="kwxigrrhn"/><path class="wm8-z7bch"/><path class="t80m7ybvg"/></g>`,
		"fallback": "kineticons:stretch-vertical-filled",
	});
}

export default Component;
