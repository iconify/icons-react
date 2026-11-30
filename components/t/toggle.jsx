import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jk_a5s_4t.css';
import '../../css/w/waq3xn-ia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jk_a5s_4t"/><path class="waq3xn-ia"/></g>`,
		"fallback": "kubai-line:toggle",
	});
}

export default Component;
