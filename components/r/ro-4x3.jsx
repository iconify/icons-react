import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/y/yxsmbmbhx.css';
import '../../css/i/ijjwzr3nz.css';
import '../../css/b/b1-ybdbrq.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="yxsmbmbhx"/><path class="ijjwzr3nz"/><path class="b1-ybdbrq"/></g>`,
		"fallback": "flag:ro-4x3",
	});
}

export default Component;
