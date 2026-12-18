import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b1gttpbzo.css';
import '../../css/p/podsi-uhm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b1gttpbzo"/><path class="podsi-uhm"/></g>`,
		"fallback": "nodo:corner-down-right",
	});
}

export default Component;
