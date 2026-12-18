import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u_0tfacji.css';
import '../../css/e/egql-pzql.css';
import '../../css/f/fyfj_o0sz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u_0tfacji"/><rect class="egql-pzql"/><path class="fyfj_o0sz"/></g>`,
		"fallback": "nodo:paste-settings",
	});
}

export default Component;
