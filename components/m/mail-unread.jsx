import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wj09z_qsu.css';
import '../../css/t/tzq1sgjfp.css';
import '../../css/b/bwouwbcxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wj09z_qsu"/><path class="tzq1sgjfp"/><path class="bwouwbcxp"/></g>`,
		"fallback": "kubai-line:mail-unread",
	});
}

export default Component;
