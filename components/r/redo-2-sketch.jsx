import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/ipt17bbrp.css';
import '../../css/q/qdfhlebxk.css';
import '../../css/g/gd3_xu4jf.css';
import '../../css/c/c0ugyb0ij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ipt17bbrp wm-k"/><path class="qdfhlebxk wm-a"/><path class="gd3_xu4jf wm-k"/><path class="c0ugyb0ij wm-a"/></g>`,
		"fallback": "withicons:redo-2-sketch",
	});
}

export default Component;
