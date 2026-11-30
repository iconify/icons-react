import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/ofhv-rfpo.css';
import '../../css/a/azptnktxl.css';
import '../../css/w/wsa-fp_sc.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ofhv-rfpo"/><path class="azptnktxl"/><path class="wsa-fp_sc"/></g>`,
		"fallback": "kubai-duotone:forward",
	});
}

export default Component;
