import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/l/l02idhbnx.css';
import '../../css/o/oafhkbc_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="l02idhbnx"/><path class="oafhkbc_e wm-a"/></g>`,
		"fallback": "withicons:baggage-claim-solid",
	});
}

export default Component;
