import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/ki25jab0k.css';
import '../../css/v/vc_on_u0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ki25jab0k"/><path class="vc_on_u0r"/></g>`,
		"fallback": "tabler:brand-fedora",
	});
}

export default Component;
