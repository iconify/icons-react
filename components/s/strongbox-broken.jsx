import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/c/c2tn1abso.css';
import '../../css/w/w3q4w6f5k.css';
import '../../css/n/ngv80ac6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="c2tn1abso"/><path class="w3q4w6f5k"/><path class="ngv80ac6s"/></g>`,
		"fallback": "fmicon:strongbox-broken",
	});
}

export default Component;
