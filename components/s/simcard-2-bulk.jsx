import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zbc03wv0l.css';
import '../../css/s/s2fy49jgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zbc03wv0l"/><path class="s2fy49jgq"/></g>`,
		"fallback": "fmicon:simcard-2-bulk",
	});
}

export default Component;
