import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wfnxxkrug.css';
import '../../css/b/b1t3790wa.css';
import '../../css/h/hi0u8_b9o.css';
import '../../css/f/ftdx0nb0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wfnxxkrug wm-shadow"/><path class="b1t3790wa wm-shadow"/><path class="hi0u8_b9o"/><path class="ftdx0nb0d"/></g>`,
		"fallback": "withicons-brutal:plane-landing",
	});
}

export default Component;
