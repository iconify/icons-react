import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nhere08iw.css';
import '../../css/e/e1kl2wz_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="nhere08iw"/><path class="e1kl2wz_z"/><line x1="6" x2="8.5" y1="12" y2="12"/><line x1="18.25" x2="21" y1="12" y2="12"/><line x1="18" x2="20.5" y1="8.25" y2="6.75"/><line x1="18" x2="20.5" y1="15.75" y2="17.25"/></g>`,
		"fallback": "nodo:flashlight",
	});
}

export default Component;
