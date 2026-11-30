import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tvxnktbdb.css';
import '../../css/v/vmtm8e1au.css';
import '../../css/u/uds3vrbhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tvxnktbdb"/><path class="vmtm8e1au"/><path class="uds3vrbhb"/></g>`,
		"fallback": "kubai-line:snowman",
	});
}

export default Component;
