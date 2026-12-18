import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4b0kn9nm.css';
import '../../css/n/nuyy6w3lg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m4b0kn9nm"/><circle class="nuyy6w3lg"/><line x1="13.75" x2="16" y1="13.75" y2="16"/></g>`,
		"fallback": "nodo:zoom-fit",
	});
}

export default Component;
