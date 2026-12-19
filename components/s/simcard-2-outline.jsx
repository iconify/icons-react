import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qqpup2bqz.css';
import '../../css/k/klz_9qydf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qqpup2bqz"/><path class="klz_9qydf"/></g>`,
		"fallback": "fmicon:simcard-2-outline",
	});
}

export default Component;
