import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/ykx8g2bmg.css';
import '../../css/w/wo8ipsjyl.css';
import '../../css/y/y4lyh-1iw.css';
import '../../css/q/qck_wfbsw.css';
import '../../css/v/vvx5zcbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow ykx8g2bmg"/><path class="wm-shadow wo8ipsjyl"/><path class="y4lyh-1iw"/><path class="qck_wfbsw"/><path class="vvx5zcbvx wm-s"/></g>`,
		"fallback": "withicons-brutal:pencil-off",
	});
}

export default Component;
