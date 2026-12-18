import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pz4y2cccp.css';
import '../../css/q/q6me5faus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pz4y2cccp"/><path class="q6me5faus"/></g>`,
		"fallback": "nodo:aqueduct",
	});
}

export default Component;
