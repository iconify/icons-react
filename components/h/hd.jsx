import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy28wzbkg.css';
import '../../css/u/u0aw6y4pl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gy28wzbkg"/><path class="u0aw6y4pl"/></g>`,
		"fallback": "nodo:hd",
	});
}

export default Component;
