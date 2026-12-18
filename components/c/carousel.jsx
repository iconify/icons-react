import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gzdbnjetx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gzdbnjetx"/><line x1="3.5" x2="3.5" y1="7" y2="17"/><line x1="20.5" x2="20.5" y1="7" y2="17"/></g>`,
		"fallback": "nodo:carousel",
	});
}

export default Component;
