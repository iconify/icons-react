import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/issidgbdg.css';
import '../../css/e/ezmjzob8d.css';
import '../../css/i/iq7c02bsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="issidgbdg"/><path class="ezmjzob8d"/><circle class="iq7c02bsp"/><line x1="9" x2="15" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:authenticator",
	});
}

export default Component;
