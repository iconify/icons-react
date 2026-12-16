import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/va1ngb_-k.css';
import '../../css/y/ythj-waqj.css';
import '../../css/n/nu5z7jobr.css';
import '../../css/l/l1q9i2bbv.css';
import '../../css/q/qsbhbrbsn.css';
import '../../css/r/rzs34-7-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="va1ngb_-k wm-shadow"/><path class="wm-shadow ythj-waqj"/><path class="nu5z7jobr"/><path class="l1q9i2bbv"/><path class="qsbhbrbsn"/><path class="rzs34-7-b"/></g>`,
		"fallback": "withicons-brutal:flag-checkered",
	});
}

export default Component;
