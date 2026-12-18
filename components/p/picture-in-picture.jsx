import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tudjbd2xs.css';
import '../../css/g/gxk5k_b3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="tudjbd2xs"/><rect class="gxk5k_b3i"/></g>`,
		"fallback": "nodo:picture-in-picture",
	});
}

export default Component;
