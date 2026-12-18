import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/t/t-007b-3c.css';
import '../../css/a/asumerb4v.css';
import '../../css/k/kk1-wgbyf.css';
import '../../css/p/p37xhb2ss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="t-007b-3c"/><path class="asumerb4v"/><path class="kk1-wgbyf"/><path class="p37xhb2ss"/></g>`,
		"fallback": "biskit:inbox-2",
	});
}

export default Component;
