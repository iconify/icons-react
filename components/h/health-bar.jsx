import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jqtum4bqm.css';
import '../../css/s/sdsgqds2j.css';
import '../../css/u/uug_0kl4d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jqtum4bqm"/><rect class="sdsgqds2j"/><path class="uug_0kl4d"/></g>`,
		"fallback": "nodo:health-bar",
	});
}

export default Component;
