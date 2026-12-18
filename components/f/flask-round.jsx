import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h0u2n4b6o.css';
import '../../css/v/vdv47vfaw.css';
import '../../css/l/l5nsmlb-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h0u2n4b6o"/><path class="vdv47vfaw"/><path class="l5nsmlb-o"/></g>`,
		"fallback": "kubai-line:flask-round",
	});
}

export default Component;
