import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ozc33ysed.css';
import '../../css/s/spiv-d6tk.css';
import '../../css/y/yjrmktboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ozc33ysed"/><path class="spiv-d6tk"/><path class="yjrmktboi"/></g>`,
		"fallback": "kubai-line:ev-charger-check",
	});
}

export default Component;
