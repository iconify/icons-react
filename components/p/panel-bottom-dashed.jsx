import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="6.25" x2="8.25" y1="14.5" y2="14.5"/><line x1="11" x2="13" y1="14.5" y2="14.5"/><line x1="15.75" x2="17.75" y1="14.5" y2="14.5"/></g>`,
		"fallback": "nodo:panel-bottom-dashed",
	});
}

export default Component;
