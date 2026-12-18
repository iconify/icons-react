import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dh2ud6bia.css';
import '../../css/r/rpiybcbcp.css';
import '../../css/e/enf1qubqi.css';
import '../../css/m/m2uwvwq2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="21" y1="7.5" y2="7.5"/><path class="dh2ud6bia"/><circle class="rpiybcbcp"/><circle class="enf1qubqi"/><path class="m2uwvwq2h"/></g>`,
		"fallback": "nodo:sheet-music",
	});
}

export default Component;
