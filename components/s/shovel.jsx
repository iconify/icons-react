import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z74bp-bqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z74bp-bqs"/><line x1="16.36" x2="19.86" y1="4.14" y2="7.64"/><line x1="18.11" x2="11.11" y1="5.89" y2="12.89"/><line x1="11.11" x2="8.89" y1="12.89" y2="15.11"/></g>`,
		"fallback": "nodo:shovel",
	});
}

export default Component;
