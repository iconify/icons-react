import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z0uw1p0xf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="5.75" x2="6.5" y1="5.75" y2="6.5"/><line x1="9.25" x2="10.25" y1="9.25" y2="10.25"/><line x1="13.25" x2="18" y1="13.25" y2="18"/><path class="z0uw1p0xf"/></g>`,
		"fallback": "nodo:arrow-dashed-down-right",
	});
}

export default Component;
