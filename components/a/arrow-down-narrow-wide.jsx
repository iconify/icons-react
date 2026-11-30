import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jl6z83j5x.css';
import '../../css/f/fxwrtzuep.css';
import '../../css/h/hq66rvvmt.css';
import '../../css/m/m3koyfgfl.css';
import '../../css/g/g9c4ykb9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jl6z83j5x"/><path class="fxwrtzuep"/><path class="hq66rvvmt"/><path class="m3koyfgfl"/><path class="g9c4ykb9u"/></g>`,
		"fallback": "kineticons:arrow-down-narrow-wide",
	});
}

export default Component;
