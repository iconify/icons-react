import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/w9f_ayb1k.css';
import '../../css/n/nnr-p6bue.css';
import '../../css/z/ztpb30a5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="w9f_ayb1k"/><path class="nnr-p6bue"/><path class="ztpb30a5y"/></g>`,
		"fallback": "biskit:inbox-star",
	});
}

export default Component;
