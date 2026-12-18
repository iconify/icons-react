import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b3b1m1byc.css';
import '../../css/v/v66t44b-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b3b1m1byc"/><path class="v66t44b-l"/></g>`,
		"fallback": "nodo:protractor",
	});
}

export default Component;
