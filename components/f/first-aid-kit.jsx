import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z6soqjb4o.css';
import '../../css/n/ntq2smm3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="z6soqjb4o"/><path class="ntq2smm3x"/></g>`,
		"fallback": "nodo:first-aid-kit",
	});
}

export default Component;
