import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tnrh0cc7s.css';
import '../../css/k/kymx55buy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tnrh0cc7s"/><path class="kymx55buy"/></g>`,
		"fallback": "nodo:shopping-bag",
	});
}

export default Component;
