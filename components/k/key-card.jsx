import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/e/eh8it74hl.css';
import '../../css/n/n6mi9z9bx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="eh8it74hl"/><path class="n6mi9z9bx"/></g>`,
		"fallback": "kubai-line:key-card",
	});
}

export default Component;
