import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zkr9d1r6z.css';
import '../../css/j/jrm06fbmp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zkr9d1r6z"/><rect class="jrm06fbmp"/></g>`,
		"fallback": "nodo:step-forward",
	});
}

export default Component;
