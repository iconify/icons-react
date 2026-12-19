import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/w/w0eb7tb-g.css';
import '../../css/u/ugcr08b1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="w0eb7tb-g"/><path class="ugcr08b1k"/></g>`,
		"fallback": "fmicon:paypal-broken",
	});
}

export default Component;
