import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fo0zoj3dt.css';
import '../../css/s/s49wpp4di.css';
import '../../css/f/ft4v4sbye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fo0zoj3dt"/><path class="s49wpp4di"/><path class="ft4v4sbye"/></g>`,
		"fallback": "nodo:smart-ring",
	});
}

export default Component;
