import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3k77mb-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k3k77mb-c"/><line x1="9.75" x2="9.75" y1="13.5" y2="17"/><line x1="14.25" x2="14.25" y1="13.5" y2="17"/></g>`,
		"fallback": "nodo:basket",
	});
}

export default Component;
