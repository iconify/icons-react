import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gco_p1nnq.css';
import '../../css/m/mwya3nh-i.css';
import '../../css/k/ko6kz5s8z.css';
import '../../css/b/b1-9sk1na.css';
import '../../css/l/lqsz7pvvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="gco_p1nnq"/><path class="mwya3nh-i"/><path class="ko6kz5s8z"/><path class="b1-9sk1na"/><path class="lqsz7pvvp"/></g>`,
		"fallback": "matita:server-plus",
	});
}

export default Component;
