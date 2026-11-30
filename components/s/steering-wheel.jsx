import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cu7smv4ue.css';
import '../../css/i/iphwh6h1s.css';
import '../../css/l/lualut4xq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cu7smv4ue"/><path class="iphwh6h1s"/><path class="lualut4xq"/></g>`,
		"fallback": "kubai-line:steering-wheel",
	});
}

export default Component;
