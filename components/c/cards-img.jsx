import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f78_vczaf.css';
import '../../css/u/uo0zprt8n.css';
import '../../css/a/afy0j17ha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f78_vczaf"/><path class="uo0zprt8n"/><path class="afy0j17ha"/></g>`,
		"fallback": "biskit:cards-img",
	});
}

export default Component;
