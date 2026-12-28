import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lc8jazb5d.css';
import '../../css/m/m3v0l2bon.css';
import '../../css/m/muj6r6b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lc8jazb5d"/><path class="m3v0l2bon"/><path class="muj6r6b8x"/></g>`,
		"fallback": "kubai-line:book-check",
	});
}

export default Component;
