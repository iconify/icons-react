import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vemkwm-0n.css';
import '../../css/s/se-281b6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="vemkwm-0n"/><line x1="9" x2="15" y1="7" y2="7"/><line x1="9" x2="15" y1="10.5" y2="10.5"/><circle class="se-281b6h"/></g>`,
		"fallback": "nodo:computer-tower",
	});
}

export default Component;
