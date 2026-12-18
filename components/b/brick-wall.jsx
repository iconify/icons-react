import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kx9cmm5cq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="kx9cmm5cq"/><line x1="3" x2="21" y1="9.5" y2="9.5"/><line x1="3" x2="21" y1="14.5" y2="14.5"/><line x1="12" x2="12" y1="4.5" y2="9.5"/><line x1="7.5" x2="7.5" y1="9.5" y2="14.5"/><line x1="16.5" x2="16.5" y1="9.5" y2="14.5"/><line x1="12" x2="12" y1="14.5" y2="19.5"/></g>`,
		"fallback": "nodo:brick-wall",
	});
}

export default Component;
