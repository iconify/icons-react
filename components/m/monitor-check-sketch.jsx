import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/o4vyebbir.css';
import '../../css/n/nq-7ihbfq.css';
import '../../css/x/xg3cg5uxk.css';
import '../../css/k/k542d05uq.css';
import '../../css/i/ivxmgpbiw.css';
import '../../css/q/qnaja0b-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="o4vyebbir"/><path class="nq-7ihbfq wm-a"/><path class="wm-s xg3cg5uxk"/><path class="k542d05uq wm-k"/><path class="ivxmgpbiw wm-a"/><path class="qnaja0b-j wm-s"/></g>`,
		"fallback": "withicons:monitor-check-sketch",
	});
}

export default Component;
