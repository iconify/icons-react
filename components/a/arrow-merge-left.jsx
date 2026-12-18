import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bsixftmxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="8" x2="8" y1="20.5" y2="3.5"/><path class="bsixftmxf"/></g>`,
		"fallback": "nodo:arrow-merge-left",
	});
}

export default Component;
