import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yexwnmbco.css';
import '../../css/g/gj04fybhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="7" x2="7" y1="3" y2="4.75"/><line x1="3" x2="11" y1="4.75" y2="4.75"/><path class="yexwnmbco"/><path class="gj04fybhh"/><line x1="14" x2="19" y1="17.25" y2="17.25"/></g>`,
		"fallback": "nodo:language",
	});
}

export default Component;
