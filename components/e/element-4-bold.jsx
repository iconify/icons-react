import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qtqmdyb1i.css';
import '../../css/s/sg7l9qb5p.css';
import '../../css/p/pgw4pue5u.css';
import '../../css/p/puouljb1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qtqmdyb1i"/><path class="sg7l9qb5p"/><path class="pgw4pue5u"/><path class="puouljb1r"/></g>`,
		"fallback": "fmicon:element-4-bold",
	});
}

export default Component;
