import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7q9cg9gy.css';
import '../../css/d/dpe-bbbjy.css';
import '../../css/e/e5vka-bdw.css';
import '../../css/r/rbm6ynb0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="c7q9cg9gy"/><path class="dpe-bbbjy"/><path class="e5vka-bdw"/><circle class="rbm6ynb0s"/></g>`,
		"fallback": "nodo:airbag",
	});
}

export default Component;
