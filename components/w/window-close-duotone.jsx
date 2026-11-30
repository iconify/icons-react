import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p6_yd6dwc.css';
import '../../css/d/dg8faxbng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="p6_yd6dwc"/><path class="dg8faxbng"/></g>`,
		"fallback": "kineticons:window-close-duotone",
	});
}

export default Component;
