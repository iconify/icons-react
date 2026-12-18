import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qq_8n4bqv.css';
import '../../css/k/kf9g9pb8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qq_8n4bqv"/><path class="kf9g9pb8i"/></g>`,
		"fallback": "nodo:corner-up-right",
	});
}

export default Component;
