import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/d/d8ztn7xhg.css';
import '../../css/x/xu2djub0x.css';
import '../../css/e/e8tkabp9z.css';
import '../../css/t/txdf20b2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="d8ztn7xhg"/><path class="xu2djub0x"/><path class="e8tkabp9z"/><path class="txdf20b2k"/></g>`,
		"fallback": "biskit:mail-send-2",
	});
}

export default Component;
