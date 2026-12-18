import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x81wpss_c.css';
import '../../css/o/oilehsshz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x81wpss_c"/><path class="oilehsshz"/></g>`,
		"fallback": "nodo:paperclip-plus",
	});
}

export default Component;
