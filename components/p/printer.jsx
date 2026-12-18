import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/c/cjt4judfd.css';
import '../../css/d/dr5t4kbpi.css';
import '../../css/e/es8-dcbnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="cjt4judfd"/><path class="dr5t4kbpi"/><path class="es8-dcbnt"/></g>`,
		"fallback": "biskit:printer",
	});
}

export default Component;
