import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y7lrxobsk.css';
import '../../css/i/i7jmu8bhb.css';
import '../../css/v/vx984ygoq.css';
import '../../css/q/qryq3ub4w.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="y7lrxobsk"/><path class="i7jmu8bhb"/><path class="vx984ygoq"/><path class="qryq3ub4w"/></g>`,
		"fallback": "kubai-duotone:history",
	});
}

export default Component;
