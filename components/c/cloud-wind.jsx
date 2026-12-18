import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/ge7h021ai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ge7h021ai"/><line x1="3" x2="9.5" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:cloud-wind",
	});
}

export default Component;
