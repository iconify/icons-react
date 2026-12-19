import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/w/wvo7txbkg.css';
import '../../css/i/i4y1mccpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="wvo7txbkg"/><path class="i4y1mccpg"/></g>`,
		"fallback": "fmicon:discover-location-twotone",
	});
}

export default Component;
