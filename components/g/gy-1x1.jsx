import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/g1lrnbqix.css';
import '../../css/q/qpz28dydz.css';
import '../../css/x/xp918bbfw.css';
import '../../css/b/bjklcmb8a.css';
import '../../css/k/knixs5_fm.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="g1lrnbqix"/><path class="qpz28dydz"/><path class="xp918bbfw"/><path class="bjklcmb8a"/><path class="knixs5_fm"/></g>`,
		"fallback": "flag:gy-1x1",
	});
}

export default Component;
