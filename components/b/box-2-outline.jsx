import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g666kw52r.css';
import '../../css/m/mpq9yab4s.css';
import '../../css/q/qvg-mtf7c.css';
import '../../css/w/wzghz26bs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g666kw52r"/><path class="mpq9yab4s"/><path class="qvg-mtf7c"/><path class="wzghz26bs"/></g>`,
		"fallback": "fmicon:box-2-outline",
	});
}

export default Component;
