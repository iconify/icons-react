import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e8whcnb6r.css';
import '../../css/z/zx65dcs-s.css';
import '../../css/x/xz1rsccmp.css';
import '../../css/c/c4-ew9byf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="e8whcnb6r wm-shadow"/><path class="wm-shadow zx65dcs-s"/><path class="xz1rsccmp"/><path class="c4-ew9byf"/></g>`,
		"fallback": "withicons-brutal:bring-to-front",
	});
}

export default Component;
