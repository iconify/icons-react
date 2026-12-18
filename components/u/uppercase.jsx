import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zk3avd7zg.css';
import '../../css/n/ny_iprp7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zk3avd7zg"/><line x1="4.05" x2="9.95" y1="15" y2="15"/><path class="ny_iprp7n"/></g>`,
		"fallback": "nodo:uppercase",
	});
}

export default Component;
