import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sbn4tgmkr.css';
import '../../css/i/iq7c02bsp.css';
import '../../css/s/sj8628s9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="8" x2="16" y1="3" y2="3"/><line x1="12" x2="12" y1="3" y2="6"/><circle class="sbn4tgmkr"/><circle class="iq7c02bsp"/><line x1="8.5" x2="8.5" y1="9.5" y2="15"/><rect class="sj8628s9y"/><line x1="15.5" x2="15.5" y1="9.5" y2="19.5"/></g>`,
		"fallback": "nodo:pulley",
	});
}

export default Component;
