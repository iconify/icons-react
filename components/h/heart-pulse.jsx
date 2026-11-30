import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lgh2qt3fc.css';
import '../../css/d/dp2n2h54f.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="lgh2qt3fc"/><path class="dp2n2h54f"/></g>`,
		"fallback": "kubai-duotone:heart-pulse",
	});
}

export default Component;
