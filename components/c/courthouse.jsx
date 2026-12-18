import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x1nz1spla.css';
import '../../css/g/g33rl7b9d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x1nz1spla"/><line x1="4" x2="4" y1="11" y2="17.5"/><line x1="20" x2="20" y1="11" y2="17.5"/><line x1="12" x2="12" y1="11.5" y2="17.5"/><path class="g33rl7b9d"/><line x1="4" x2="20" y1="17.5" y2="17.5"/><line x1="3" x2="21" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:courthouse",
	});
}

export default Component;
