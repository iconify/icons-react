import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dvbin_biv.css';
import '../../css/v/v8u-pacgw.css';
import '../../css/h/h9kbdz3_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dvbin_biv"/><path class="v8u-pacgw"/><circle class="h9kbdz3_r"/></g>`,
		"fallback": "lucide:person-swimming",
	});
}

export default Component;
