import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/rkken_pys.css';
import '../../css/c/c658wh4qa.css';
import '../../css/x/xnfy7wbut.css';
import '../../css/b/ba9th1brk.css';
import '../../css/b/bhcl_39iy.css';
import '../../css/r/ryv6b2bjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="rkken_pys"/><path class="c658wh4qa"/><path class="xnfy7wbut"/></g><path class="ba9th1brk"/><path class="bhcl_39iy"/><path class="ryv6b2bjk"/></g>`,
		"fallback": "fmicon:javascript-duotone",
	});
}

export default Component;
