import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/poqowxlci.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/um96vfdbr.css';
import '../../css/p/pj0cahbsb.css';
import '../../css/j/jpvgbf40d.css';
import '../../css/p/p_k7vcb_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="poqowxlci secondary"/><g class="dt0cm9dhy primary"><path class="um96vfdbr"/><path class="pj0cahbsb"/><path class="jpvgbf40d"/><path class="p_k7vcb_g"/></g>`,
		"fallback": "iconaut:circuit-breaker-duo",
	});
}

export default Component;
