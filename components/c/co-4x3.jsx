import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/t/tz3q-tbom.css';
import '../../css/f/fi_400cvl.css';
import '../../css/v/vu4_td0kh.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="tz3q-tbom"/><path class="fi_400cvl"/><path class="vu4_td0kh"/></g>`,
		"fallback": "flag:co-4x3",
	});
}

export default Component;
