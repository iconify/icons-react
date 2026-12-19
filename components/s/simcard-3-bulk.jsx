import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gqm8_pbpr.css';
import '../../css/f/fwvcy3bxb.css';
import '../../css/e/eecky977a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gqm8_pbpr"/><path class="fwvcy3bxb"/><path class="eecky977a"/></g>`,
		"fallback": "fmicon:simcard-3-bulk",
	});
}

export default Component;
