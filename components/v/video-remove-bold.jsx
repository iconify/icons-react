import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gt_0d1bjn.css';
import '../../css/k/krwq6abwt.css';
import '../../css/g/gc67ru55a.css';
import '../../css/s/scco54bfb.css';
import '../../css/n/n5ip8ubqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gt_0d1bjn"/><path class="krwq6abwt"/><path class="gc67ru55a"/><path class="scco54bfb"/><path class="n5ip8ubqx"/></g>`,
		"fallback": "fmicon:video-remove-bold",
	});
}

export default Component;
