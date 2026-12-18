import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vfm-er0ha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vfm-er0ha"/><line x1="8.72" x2="5.45" y1="13.21" y2="10.91"/><line x1="10.63" x2="9.09" y1="11.74" y2="7.51"/><line x1="13.37" x2="14.91" y1="11.74" y2="7.51"/><line x1="15.28" x2="18.55" y1="13.21" y2="10.91"/></g>`,
		"fallback": "nodo:croissant",
	});
}

export default Component;
