import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wpzg0gj1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wpzg0gj1m"/><line x1="7" x2="7" y1="15" y2="20.5"/><line x1="17" x2="17" y1="15" y2="20.5"/><line x1="4" x2="20" y1="20.5" y2="20.5"/><line x1="6" x2="14" y1="7.5" y2="7.5"/><line x1="6" x2="11" y1="11" y2="11"/></g>`,
		"fallback": "nodo:billboard",
	});
}

export default Component;
