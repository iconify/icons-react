import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x-vki7b2z.css';
import '../../css/m/m6a3e3btz.css';
import '../../css/g/g2ncvrepr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><rect class="x-vki7b2z"/><rect class="m6a3e3btz"/><path class="g2ncvrepr"/></g>`,
		"fallback": "meteor-icons:server",
	});
}

export default Component;
