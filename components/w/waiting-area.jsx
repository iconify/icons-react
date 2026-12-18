import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhn6e5m5l.css';
import '../../css/k/kknfx-b8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lhn6e5m5l"/><rect class="kknfx-b8g"/><line x1="6" x2="6" y1="17" y2="20.75"/><line x1="18" x2="18" y1="17" y2="20.75"/></g>`,
		"fallback": "nodo:waiting-area",
	});
}

export default Component;
