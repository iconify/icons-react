import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vplobzr_v.css';
import '../../css/w/wyodrx1jb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vplobzr_v"/><path class="wyodrx1jb"/></g>`,
		"fallback": "vadivam:mail-check",
	});
}

export default Component;
