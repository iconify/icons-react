import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f5rkq6bou.css';
import '../../css/m/mxo3n_f5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f5rkq6bou"/><path class="mxo3n_f5f"/></g>`,
		"fallback": "nodo:pharmacy",
	});
}

export default Component;
