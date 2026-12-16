import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/fqecglb-h.css';
import '../../css/q/qtq6qrg6k.css';
import '../../css/g/g43dt-bfl.css';
import '../../css/x/x8ra6ablm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="fqecglb-h wm-shadow"/><path class="qtq6qrg6k wm-shadow"/><path class="g43dt-bfl"/><path class="wm-s x8ra6ablm"/></g>`,
		"fallback": "withicons-brutal:champagne-toast",
	});
}

export default Component;
