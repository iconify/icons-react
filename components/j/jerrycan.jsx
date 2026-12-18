import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xk3a7cuol.css';
import '../../css/s/sw2cxf3ev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xk3a7cuol"/><line x1="16.75" x2="18.25" y1="9.25" y2="7.75"/><path class="sw2cxf3ev"/></g>`,
		"fallback": "nodo:jerrycan",
	});
}

export default Component;
