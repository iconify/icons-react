import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/t7zcqfbak.css';
import '../../css/m/mtcbmcb5q.css';
import '../../css/n/n9lbesqll.css';
import '../../css/f/fzju_2z3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="t7zcqfbak"/><path class="mtcbmcb5q"/><path class="n9lbesqll"/><path class="fzju_2z3g"/></g>`,
		"fallback": "fmicon:like-shapes-broken",
	});
}

export default Component;
