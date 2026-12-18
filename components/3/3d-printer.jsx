import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o59up2mnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="20" y1="3.5" y2="3.5"/><path class="o59up2mnt"/><line x1="2.75" x2="21.25" y1="21" y2="21"/></g>`,
		"fallback": "nodo:3d-printer",
	});
}

export default Component;
