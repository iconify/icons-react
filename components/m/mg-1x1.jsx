import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/j/j1ppmlbur.css';
import '../../css/o/oo3_c2obd.css';
import '../../css/w/wps4e9ynm.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="j1ppmlbur"/><path class="oo3_c2obd"/><path class="wps4e9ynm"/></g>`,
		"fallback": "flag:mg-1x1",
	});
}

export default Component;
