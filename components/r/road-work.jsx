import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fcipweb6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fcipweb6d"/><line x1="7.5" x2="10.5" y1="12.5" y2="6"/><line x1="13" x2="16" y1="12.5" y2="6"/><line x1="6" x2="6" y1="12.5" y2="20.5"/><line x1="18" x2="18" y1="12.5" y2="20.5"/><line x1="3.75" x2="8.25" y1="20.5" y2="20.5"/><line x1="15.75" x2="20.25" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:road-work",
	});
}

export default Component;
