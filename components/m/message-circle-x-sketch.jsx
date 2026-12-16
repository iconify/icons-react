import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/ofcmq1vdb.css';
import '../../css/f/fs679dkos.css';
import '../../css/e/euyzdk8lw.css';
import '../../css/k/ktpazpbkm.css';
import '../../css/a/ap2sr4b3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ofcmq1vdb"/><path class="fs679dkos wm-k"/><path class="euyzdk8lw wm-a"/><path class="ktpazpbkm wm-k"/><path class="ap2sr4b3o wm-a"/></g>`,
		"fallback": "withicons:message-circle-x-sketch",
	});
}

export default Component;
