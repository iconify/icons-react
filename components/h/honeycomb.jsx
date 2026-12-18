import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jq-3a3bee.css';
import '../../css/t/tmmd65vnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jq-3a3bee"/><path class="tmmd65vnq"/></g>`,
		"fallback": "nodo:honeycomb",
	});
}

export default Component;
