import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ntcm-tldf.css';
import '../../css/v/vvqc633lt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ntcm-tldf"/><path class="vvqc633lt"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:tax-off",
	});
}

export default Component;
