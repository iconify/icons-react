import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/j/jl6z83j5x.css';
import '../../css/f/fxwrtzuep.css';
import '../../css/g/gjab3kbge.css';
import '../../css/u/uc661cbro.css';
import '../../css/a/a8ibb0bcy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="jl6z83j5x"/><path class="fxwrtzuep"/><path class="gjab3kbge"/><path class="uc661cbro"/><path class="a8ibb0bcy"/></g>`,
		"fallback": "kineticons:arrow-down-1-0-duotone",
	});
}

export default Component;
