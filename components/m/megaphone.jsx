import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/mzck7hwnn.css';
import '../../css/r/rnlxe_b0i.css';
import '../../css/b/b9fflfb2p.css';
import '../../css/o/ozfagnb9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="mzck7hwnn wm-shadow"/><path class="rnlxe_b0i wm-shadow"/><path class="b9fflfb2p"/><path class="ozfagnb9y"/></g>`,
		"fallback": "withicons-brutal:megaphone",
	});
}

export default Component;
