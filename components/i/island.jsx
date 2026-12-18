import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/etv79mbsr.css';
import '../../css/t/tekyb123m.css';
import '../../css/w/w3txhhihf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="etv79mbsr"/><path class="tekyb123m"/><path class="w3txhhihf"/></g>`,
		"fallback": "nodo:island",
	});
}

export default Component;
