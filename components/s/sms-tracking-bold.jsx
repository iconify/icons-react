import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k9dk3lb1u.css';
import '../../css/k/ksr06cg6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k9dk3lb1u"/><path class="ksr06cg6v"/></g>`,
		"fallback": "fmicon:sms-tracking-bold",
	});
}

export default Component;
