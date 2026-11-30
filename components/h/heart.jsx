import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lgh2qt3fc.css';
import '../../css/c/c_nkhmb3h.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="lgh2qt3fc"/><path class="c_nkhmb3h"/></g>`,
		"fallback": "kubai-duotone:heart",
	});
}

export default Component;
