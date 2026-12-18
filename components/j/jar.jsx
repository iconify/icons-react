import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/no1ofwbdw.css';
import '../../css/g/g-9w6l-1x.css';
import '../../css/s/stho8bcxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="no1ofwbdw"/><rect class="g-9w6l-1x"/><rect class="stho8bcxp"/></g>`,
		"fallback": "nodo:jar",
	});
}

export default Component;
