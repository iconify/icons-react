import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ijgr9dd3s.css';
import '../../css/a/a7-1bnbtc.css';
import '../../css/a/a1k2n-bni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ijgr9dd3s"/><path class="a7-1bnbtc"/><path class="a1k2n-bni"/></g>`,
		"fallback": "kubai-line:banknote",
	});
}

export default Component;
