import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ys6zblbxk.css';
import '../../css/h/hc6xxwbkv.css';
import '../../css/h/h3ji5wmxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ys6zblbxk"/><path class="hc6xxwbkv"/><path class="h3ji5wmxo"/></g>`,
		"fallback": "kubai-line:utensils",
	});
}

export default Component;
