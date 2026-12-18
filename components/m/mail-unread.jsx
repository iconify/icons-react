import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qnak72g-c.css';
import '../../css/f/furd58bwb.css';
import '../../css/y/ybufkabpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qnak72g-c"/><path class="furd58bwb"/><circle class="ybufkabpo"/></g>`,
		"fallback": "nodo:mail-unread",
	});
}

export default Component;
