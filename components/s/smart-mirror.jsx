import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ynb7y4bgt.css';
import '../../css/c/c5227obte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ynb7y4bgt"/><path class="c5227obte"/></g>`,
		"fallback": "nodo:smart-mirror",
	});
}

export default Component;
