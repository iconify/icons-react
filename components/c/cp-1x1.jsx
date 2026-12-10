import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/e/erzf03bmv.css';
import '../../css/r/rqhwu4b-q.css';
import '../../css/l/laz6hpb4c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="erzf03bmv"/><path class="rqhwu4b-q"/><path class="laz6hpb4c"/></g>`,
		"fallback": "flag:cp-1x1",
	});
}

export default Component;
