import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3frlbb1n.css';
import '../../css/u/uq-lmmbje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k3frlbb1n"/><path class="uq-lmmbje"/></g>`,
		"fallback": "nodo:yurt",
	});
}

export default Component;
