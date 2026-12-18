import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yicd6nb6n.css';
import '../../css/c/cw0nzy8oz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="20" y1="5.5" y2="5.5"/><path class="yicd6nb6n"/><path class="cw0nzy8oz"/></g>`,
		"fallback": "nodo:line-break",
	});
}

export default Component;
