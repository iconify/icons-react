import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z677yybhb.css';
import '../../css/i/ig7-9g36m.css';
import '../../css/s/sgh64ccko.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="z677yybhb"/><path class="ig7-9g36m"/><path class="sgh64ccko"/></g>`,
		"fallback": "kubai-duotone:octagon-alert",
	});
}

export default Component;
