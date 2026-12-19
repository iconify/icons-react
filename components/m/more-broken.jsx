import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rojfowbyv.css';
import '../../css/u/uzdxcfz-k.css';
import '../../css/q/qr2n5db6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rojfowbyv"/><path class="uzdxcfz-k"/><path class="qr2n5db6m"/></g>`,
		"fallback": "fmicon:more-broken",
	});
}

export default Component;
