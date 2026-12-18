import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/t/tgdpy7w4h.css';
import '../../css/m/m50y7gbvv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="tgdpy7w4h"/><path class="m50y7gbvv"/></g>`,
		"fallback": "biskit:sun-2",
	});
}

export default Component;
