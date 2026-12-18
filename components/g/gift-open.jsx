import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mpjuj8bel.css';
import '../../css/l/lpftlcz8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mpjuj8bel"/><line x1="12" x2="12" y1="11.5" y2="20.5"/><path class="lpftlcz8l"/></g>`,
		"fallback": "nodo:gift-open",
	});
}

export default Component;
