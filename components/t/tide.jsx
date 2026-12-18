import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gcfqapbfe.css';
import '../../css/x/xotnuts-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="3" y2="11.5"/><path class="gcfqapbfe"/><path class="xotnuts-i"/></g>`,
		"fallback": "nodo:tide",
	});
}

export default Component;
