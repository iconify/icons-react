import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w7c112b8z.css';
import '../../css/d/das74hqvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="w7c112b8z"/><circle class="das74hqvz"/></g>`,
		"fallback": "nodo:blend-mode",
	});
}

export default Component;
