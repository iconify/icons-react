import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dna8n5b6m.css';
import '../../css/h/hzk47gbnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dna8n5b6m"/><path class="hzk47gbnm"/></g>`,
		"fallback": "nodo:automation",
	});
}

export default Component;
