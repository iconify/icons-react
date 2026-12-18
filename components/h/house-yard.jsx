import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pp3lscbpq.css';
import '../../css/t/tn-buackl.css';
import '../../css/w/wlqlz-1bd.css';
import '../../css/h/h7lrvl5im.css';
import '../../css/o/o-9esmbov.css';
import '../../css/j/j_jm-jbmq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="pp3lscbpq"/><path class="tn-buackl"/><path class="wlqlz-1bd"/><path class="h7lrvl5im"/><path class="o-9esmbov"/><path class="j_jm-jbmq"/></g>`,
		"fallback": "biskit:house-yard",
	});
}

export default Component;
