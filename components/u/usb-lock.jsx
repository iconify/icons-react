import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vuynre3mx.css';
import '../../css/o/o7g8xfb_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vuynre3mx"/><path class="o7g8xfb_h"/></g>`,
		"fallback": "nodo:usb-lock",
	});
}

export default Component;
