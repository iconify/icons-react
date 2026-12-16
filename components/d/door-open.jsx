import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/o/ofdp1tb1c.css';
import '../../css/f/f5r_8e49l.css';
import '../../css/a/a8jnoac-h.css';
import '../../css/o/ow33-4b8p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="ofdp1tb1c wm-shadow"/><path class="f5r_8e49l wm-shadow"/><path class="a8jnoac-h"/><path class="ow33-4b8p"/></g>`,
		"fallback": "withicons-brutal:door-open",
	});
}

export default Component;
