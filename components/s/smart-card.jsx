import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy28wzbkg.css';
import '../../css/g/gy_7s4bne.css';
import '../../css/j/j5fsbxtnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gy28wzbkg"/><rect class="gy_7s4bne"/><line x1="8.5" x2="8.5" y1="8.5" y2="13.5"/><line x1="6" x2="10.5" y1="16" y2="16"/><path class="j5fsbxtnb"/></g>`,
		"fallback": "nodo:smart-card",
	});
}

export default Component;
