import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/exotgb71o.css';
import '../../css/p/pw8kx4-lw.css';
import '../../css/o/oi-q4pbmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="exotgb71o"/><path class="pw8kx4-lw"/><path class="oi-q4pbmj"/></g>`,
		"fallback": "lucide-extended:hole-duotone",
	});
}

export default Component;
