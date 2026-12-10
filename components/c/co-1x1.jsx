import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/d/dix8ohbse.css';
import '../../css/h/h1g9nvnfq.css';
import '../../css/v/v_tmiihyo.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="dix8ohbse"/><path class="h1g9nvnfq"/><path class="v_tmiihyo"/></g>`,
		"fallback": "flag:co-1x1",
	});
}

export default Component;
