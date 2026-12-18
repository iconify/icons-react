import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iag00d-vp.css';
import '../../css/u/uxrvg1bib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iag00d-vp"/><path class="uxrvg1bib"/></g>`,
		"fallback": "nodo:coral",
	});
}

export default Component;
