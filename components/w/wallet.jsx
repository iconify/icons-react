import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yht_00byp.css';
import '../../css/a/a6r9mp81c.css';
import '../../css/e/e83tehb8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yht_00byp"/><path class="a6r9mp81c"/><path class="e83tehb8x"/></g>`,
		"fallback": "kubai-line:wallet",
	});
}

export default Component;
