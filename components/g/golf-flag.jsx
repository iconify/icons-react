import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ls3htu7wy.css';
import '../../css/n/n72l0gb6k.css';
import '../../css/q/qy90xf_5u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ls3htu7wy"/><path class="n72l0gb6k"/><path class="qy90xf_5u"/></g>`,
		"fallback": "kubai-line:golf-flag",
	});
}

export default Component;
