import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/juv_njbai.css';
import '../../css/k/kbyuv6_eo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="juv_njbai"/><path class="kbyuv6_eo"/></g>`,
		"fallback": "nodo:biohazard",
	});
}

export default Component;
