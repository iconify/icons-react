import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tds8hx9ob.css';
import '../../css/j/jl-8w1l6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tds8hx9ob"/><path class="jl-8w1l6l"/></g>`,
		"fallback": "fmicon:export-2-bold",
	});
}

export default Component;
