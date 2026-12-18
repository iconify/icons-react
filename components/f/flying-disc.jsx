import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/ql_20ebsy.css';
import '../../css/k/kqvrzdyts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ql_20ebsy"/><path class="kqvrzdyts"/></g>`,
		"fallback": "nodo:flying-disc",
	});
}

export default Component;
