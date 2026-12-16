import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/j3ed0j72o.css';
import '../../css/z/z5-gy3bzg.css';
import '../../css/o/o7-87_bcq.css';
import '../../css/h/hvuj52bgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="j3ed0j72o"/><path class="wm-k z5-gy3bzg"/><path class="o7-87_bcq wm-k"/><path class="hvuj52bgo wm-a"/></g>`,
		"fallback": "withicons:cable-car-sketch",
	});
}

export default Component;
