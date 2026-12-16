import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/t/twbc5x0ja.css';
import '../../css/t/tu_4g2b_u.css';
import '../../css/j/j74zn1d0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="twbc5x0ja"/><path class="tu_4g2b_u wm-a"/><path class="j74zn1d0i wm-s"/></g>`,
		"fallback": "withicons:users-x-solid",
	});
}

export default Component;
