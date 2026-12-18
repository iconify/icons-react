import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vsin-bbya.css';
import '../../css/t/trf4k8b4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="vsin-bbya"/><circle class="trf4k8b4g"/></g>`,
		"fallback": "nodo:circles-overlap",
	});
}

export default Component;
