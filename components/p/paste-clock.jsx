import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u_0tfacji.css';
import '../../css/e/egql-pzql.css';
import '../../css/f/fogm9pw4v.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u_0tfacji"/><rect class="egql-pzql"/><path class="fogm9pw4v"/><path class="am7e-zb7u"/></g>`,
		"fallback": "nodo:paste-clock",
	});
}

export default Component;
