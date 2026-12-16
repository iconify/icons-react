import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/rpljzbkci.css';
import '../../css/d/d1r58nbix.css';
import '../../css/m/mylhcvbyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="rpljzbkci wm-shadow"/><path class="d1r58nbix wm-shadow"/><path class="mylhcvbyp"/></g>`,
		"fallback": "withicons-brutal:qr-code",
	});
}

export default Component;
