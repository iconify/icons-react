import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/natcxcbwg.css';
import '../../css/r/rdq9h-uxl.css';
import '../../css/c/cglo-d4pv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="natcxcbwg"/><path class="rdq9h-uxl"/><path class="cglo-d4pv"/></g>`,
		"fallback": "nodo:paintbrush",
	});
}

export default Component;
