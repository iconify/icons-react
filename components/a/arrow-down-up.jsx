import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jl6z83j5x.css';
import '../../css/f/fxwrtzuep.css';
import '../../css/f/fp_ddcd-s.css';
import '../../css/e/ebqdv0b7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jl6z83j5x"/><path class="fxwrtzuep"/><path class="fp_ddcd-s"/><path class="ebqdv0b7e"/></g>`,
		"fallback": "kineticons:arrow-down-up",
	});
}

export default Component;
