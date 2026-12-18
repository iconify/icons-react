import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d5vi1cb-a.css';
import '../../css/g/grmq5105q.css';
import '../../css/a/a0fmm4b-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="d5vi1cb-a"/><path class="grmq5105q"/><path class="a0fmm4b-x"/></g>`,
		"fallback": "biskit:collapse-bottom",
	});
}

export default Component;
