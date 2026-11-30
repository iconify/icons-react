import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oyb-ncgiy.css';
import '../../css/e/ey45k9b5w.css';
import '../../css/f/fsc2y0boq.css';
import '../../css/q/qtj-xccdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oyb-ncgiy"/><path class="ey45k9b5w"/><path class="fsc2y0boq"/><path class="qtj-xccdg"/></g>`,
		"fallback": "kineticons:square-arrow-out-up-right-duotone",
	});
}

export default Component;
