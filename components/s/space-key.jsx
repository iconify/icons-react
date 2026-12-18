import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy28wzbkg.css';
import '../../css/p/p2kt-fbyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gy28wzbkg"/><line x1="2.5" x2="21.5" y1="15.5" y2="15.5"/><path class="p2kt-fbyq"/></g>`,
		"fallback": "nodo:space-key",
	});
}

export default Component;
