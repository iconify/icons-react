import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/si_g8ptjq.css';
import '../../css/o/ooid8zbud.css';
import '../../css/k/k3-o-g84c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="si_g8ptjq"/><path class="ooid8zbud"/><path class="k3-o-g84c"/></g>`,
		"fallback": "kubai-line:save",
	});
}

export default Component;
