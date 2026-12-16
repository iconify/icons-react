import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/q/q2tsw-b3d.css';
import '../../css/l/lfenxebcl.css';
import '../../css/n/nclmbklcf.css';
import '../../css/h/hiadnc_tf.css';
import '../../css/f/f3nl4sbzt.css';
import '../../css/w/wo89xnbgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="q2tsw-b3d"/><path class="lfenxebcl wm-shine"/><path class="nclmbklcf wm-k"/><path class="hiadnc_tf wm-a"/><path class="f3nl4sbzt wm-s"/><path class="wm-deco wo89xnbgv"/></g>`,
		"fallback": "withicons-kawaii:avatar-alien",
	});
}

export default Component;
