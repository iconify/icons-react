import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e_jvt6jrv.css';
import '../../css/t/ti0w-zbiv.css';
import '../../css/i/ijvcdjwpv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="e_jvt6jrv"/><path class="ti0w-zbiv"/><path class="ijvcdjwpv"/></g>`,
		"fallback": "kubai-line:divide",
	});
}

export default Component;
