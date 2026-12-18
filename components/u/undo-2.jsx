import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/e/e0-zcs53v.css';
import '../../css/s/s-0q3uysr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="e0-zcs53v"/><path class="s-0q3uysr"/></g>`,
		"fallback": "biskit:undo-2",
	});
}

export default Component;
