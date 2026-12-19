import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/ks7h6h1mk.css';
import '../../css/t/t7zcqfbak.css';
import '../../css/m/mtcbmcb5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ks7h6h1mk"/><path class="t7zcqfbak"/><path class="mtcbmcb5q"/></g>`,
		"fallback": "fmicon:like-shapes",
	});
}

export default Component;
