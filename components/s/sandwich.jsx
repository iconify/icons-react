import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/v-yq73brn.css';
import '../../css/q/qn5seubeu.css';
import '../../css/e/edgmddbmq.css';
import '../../css/c/ctpldgyik.css';
import '../../css/o/oxgdu8bvx.css';
import '../../css/r/rd-zvkcpa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="v-yq73brn wm-shadow"/><path class="qn5seubeu wm-shadow"/><path class="edgmddbmq"/><path class="ctpldgyik"/><path class="oxgdu8bvx"/><path class="rd-zvkcpa"/></g>`,
		"fallback": "withicons-brutal:sandwich",
	});
}

export default Component;
