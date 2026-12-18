import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i0wwohbdm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="i0wwohbdm"/><line x1="12" x2="12" y1="2.75" y2="21.25"/><line x1="6.5" x2="9.5" y1="6" y2="6"/><line x1="6.5" x2="9.5" y1="9.5" y2="9.5"/><line x1="14.5" x2="17.5" y1="6" y2="6"/><line x1="14.5" x2="17.5" y1="9.5" y2="9.5"/><line x1="9.5" x2="9.5" y1="13" y2="15.5"/><line x1="14.5" x2="14.5" y1="13" y2="15.5"/></g>`,
		"fallback": "nodo:locker",
	});
}

export default Component;
