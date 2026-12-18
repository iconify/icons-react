import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k812nnbpb.css';
import '../../css/v/v8l13mfju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k812nnbpb"/><path class="v8l13mfju"/></g>`,
		"fallback": "nodo:arrow-loop-right",
	});
}

export default Component;
