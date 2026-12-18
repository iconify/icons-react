import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ok0wizfvb.css';
import '../../css/u/u9t9zj08o.css';
import '../../css/u/um-cc44yk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ok0wizfvb"/><line x1="6" x2="6" y1="5.5" y2="9"/><line x1="6" x2="6" y1="16" y2="19.5"/><rect class="u9t9zj08o"/><line x1="12" x2="12" y1="3.5" y2="6"/><line x1="12" x2="12" y1="12.5" y2="16.5"/><rect class="um-cc44yk"/><line x1="18" x2="18" y1="7.5" y2="11"/><line x1="18" x2="18" y1="17.5" y2="20.5"/></g>`,
		"fallback": "nodo:chart-candlestick",
	});
}

export default Component;
