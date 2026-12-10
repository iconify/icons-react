import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/x/x2ob6bc_q.css';
import '../../css/z/zzjm9eb0d.css';
import '../../css/n/nutv2vb5g.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="x2ob6bc_q"/><path class="zzjm9eb0d"/><path class="nutv2vb5g"/></g>`,
		"fallback": "flag:cr-1x1",
	});
}

export default Component;
