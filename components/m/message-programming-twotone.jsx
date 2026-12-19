import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pizvazb9t.css';
import '../../css/q/q4jmy2vlb.css';
import '../../css/s/so5j9cxlo.css';
import '../../css/i/ibcbmdb3w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="pizvazb9t"/><path class="q4jmy2vlb"/><path class="so5j9cxlo"/><path class="ibcbmdb3w"/></g>`,
		"fallback": "fmicon:message-programming-twotone",
	});
}

export default Component;
