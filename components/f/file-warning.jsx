import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n-7a_ebed.css';
import '../../css/u/ukrv8ebxm.css';
import '../../css/m/m6jbombcx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n-7a_ebed"/><path class="ukrv8ebxm"/><path class="m6jbombcx"/></g>`,
		"fallback": "kubai-line:file-warning",
	});
}

export default Component;
