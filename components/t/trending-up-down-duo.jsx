import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e0sfeqbod.css';
import '../../css/l/lqgsg9bmz.css';
import '../../css/k/kdmh2jbsh.css';
import '../../css/c/cnl0pfbsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e0sfeqbod"/><path class="lqgsg9bmz wm-a"/><path class="kdmh2jbsh"/><path class="cnl0pfbsc wm-a"/></g>`,
		"fallback": "withicons:trending-up-down-duo",
	});
}

export default Component;
