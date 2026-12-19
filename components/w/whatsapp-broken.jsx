import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/h/hogo68bef.css';
import '../../css/u/uqgivrplu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="hogo68bef"/><path class="uqgivrplu"/></g>`,
		"fallback": "fmicon:whatsapp-broken",
	});
}

export default Component;
