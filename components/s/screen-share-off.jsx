import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zzwky99oy.css';
import '../../css/z/zq20osxhg.css';
import '../../css/n/nm9spmb5j.css';
import '../../css/c/ctl1y3bmd.css';
import '../../css/n/nn7rqpb2r.css';
import '../../css/r/rmgh00tbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow zzwky99oy"/><path class="zq20osxhg"/><path class="nm9spmb5j"/><path class="ctl1y3bmd"/><path class="nn7rqpb2r"/><path class="rmgh00tbq wm-s"/></g>`,
		"fallback": "withicons-retro:screen-share-off",
	});
}

export default Component;
