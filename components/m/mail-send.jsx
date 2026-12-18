import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/p/pgx5v6bne.css';
import '../../css/e/e8tkabp9z.css';
import '../../css/l/lnjub1b_g.css';
import '../../css/g/g5lqa5_oe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="pgx5v6bne"/><path class="e8tkabp9z"/><path class="lnjub1b_g"/><path class="g5lqa5_oe"/></g>`,
		"fallback": "biskit:mail-send",
	});
}

export default Component;
