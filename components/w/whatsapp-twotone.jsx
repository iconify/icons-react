import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/h/h75y8_bbm.css';
import '../../css/v/v5hkj2b6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="h75y8_bbm"/><path class="v5hkj2b6o"/></g>`,
		"fallback": "fmicon:whatsapp-twotone",
	});
}

export default Component;
