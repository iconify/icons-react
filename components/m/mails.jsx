import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdd4h_dxb.css';
import '../../css/k/k6_d5vzxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fdd4h_dxb"/><path class="k6_d5vzxa"/></g>`,
		"fallback": "nodo:mails",
	});
}

export default Component;
