import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q769e_n4o.css';
import '../../css/e/ev29wl_cm.css';
import '../../css/o/o6p3gbbvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q769e_n4o"/><path class="ev29wl_cm"/><path class="o6p3gbbvw"/></g>`,
		"fallback": "kubai-line:shield-user",
	});
}

export default Component;
