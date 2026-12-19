import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rojfowbyv.css';
import '../../css/u/uzdxcfz-k.css';
import '../../css/o/osd9xnbqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rojfowbyv"/><path class="uzdxcfz-k"/><path class="osd9xnbqq"/></g>`,
		"fallback": "fmicon:more-twotone",
	});
}

export default Component;
