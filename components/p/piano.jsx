import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tudjbd2xs.css';
import '../../css/c/cbdxsjbkr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="tudjbd2xs"/><path class="cbdxsjbkr"/><line x1="7.25" x2="7.25" y1="13" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/><line x1="16.75" x2="16.75" y1="13" y2="20"/></g>`,
		"fallback": "nodo:piano",
	});
}

export default Component;
