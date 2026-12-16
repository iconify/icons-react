import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/z4crm_bej.css';
import '../../css/i/irem-gbbc.css';
import '../../css/k/kh6aa_b-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow z4crm_bej"/><path class="irem-gbbc wm-shadow"/><path class="kh6aa_b-j"/></g>`,
		"fallback": "withicons-brutal:chart-network",
	});
}

export default Component;
