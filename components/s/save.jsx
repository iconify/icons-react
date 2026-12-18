import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h1dpjsq0j.css';
import '../../css/l/lqlic_c-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h1dpjsq0j"/><path class="lqlic_c-q"/></g>`,
		"fallback": "nodo:save",
	});
}

export default Component;
