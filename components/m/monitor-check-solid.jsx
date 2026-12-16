import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/h/hvei0tbij.css';
import '../../css/c/ca41k3b-d.css';
import '../../css/s/sw2ss7brp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="hvei0tbij"/><path class="ca41k3b-d wm-a"/><path class="sw2ss7brp wm-s"/></g>`,
		"fallback": "withicons:monitor-check-solid",
	});
}

export default Component;
