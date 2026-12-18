import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/it7212d7q.css';
import '../../css/s/snot24blj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="it7212d7q"/><path class="snot24blj"/><line x1="17.62" x2="19.25" y1="12.04" y2="21"/></g>`,
		"fallback": "nodo:masquerade-mask",
	});
}

export default Component;
