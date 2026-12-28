import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tc725ac-i.css';
import '../../css/j/jyrlx5sos.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tc725ac-i"/><path class="jyrlx5sos"/></g>`,
		"fallback": "kubai-duotone:map-pin-check",
	});
}

export default Component;
