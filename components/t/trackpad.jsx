import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l2qto2utp.css';
import '../../css/i/iq7c02bsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="l2qto2utp"/><line x1="3" x2="21" y1="14.5" y2="14.5"/><line x1="12" x2="12" y1="14.5" y2="19.5"/><circle class="iq7c02bsp"/></g>`,
		"fallback": "nodo:trackpad",
	});
}

export default Component;
