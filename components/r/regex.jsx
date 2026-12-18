import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mvvp6eblo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mvvp6eblo"/><line x1="15.5" x2="15.5" y1="3.5" y2="13.5"/><line x1="11.17" x2="19.83" y1="6" y2="11"/><line x1="11.17" x2="19.83" y1="11" y2="6"/></g>`,
		"fallback": "nodo:regex",
	});
}

export default Component;
