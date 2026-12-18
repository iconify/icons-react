import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yfko7kpar.css';
import '../../css/g/gn40vmbpa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yfko7kpar"/><path class="gn40vmbpa"/><line x1="11" x2="13" y1="17.25" y2="17.25"/></g>`,
		"fallback": "nodo:alien",
	});
}

export default Component;
