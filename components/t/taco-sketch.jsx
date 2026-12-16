import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/ynunpybpo.css';
import '../../css/s/st8f2kbik.css';
import '../../css/j/jno7h7b_l.css';
import '../../css/k/kd0k8bb4t.css';
import '../../css/e/easmnjlnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ynunpybpo"/><path class="st8f2kbik wm-k"/><path class="jno7h7b_l wm-a"/><path class="kd0k8bb4t wm-k"/><path class="easmnjlnk wm-a"/></g>`,
		"fallback": "withicons:taco-sketch",
	});
}

export default Component;
