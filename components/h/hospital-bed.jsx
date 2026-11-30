import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/e/e8hfkuyht.css';
import '../../css/f/f_qm_3ygu.css';
import '../../css/k/ko9-az_tv.css';
import '../../css/c/cfoebnx6q.css';
import '../../css/n/n4aw6rb8h.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGBFLdQdAM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="e8hfkuyht"/></mask></defs><g mask="url(#SVGBFLdQdAM)"><path class="f_qm_3ygu"/></g><g mask="url(#SVGBFLdQdAM)"><path class="ko9-az_tv"/></g><path class="cfoebnx6q"/><path class="n4aw6rb8h"/></g>`,
		"fallback": "kubai-duotone:hospital-bed",
	});
}

export default Component;
