import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jw0xpd6yg.css';
import '../../css/b/b7ylkibdm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jw0xpd6yg"/><path class="b7ylkibdm"/></g>`,
		"fallback": "kubai-line:pin-tilt",
	});
}

export default Component;
