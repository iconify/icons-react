import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s5vmwfbxr.css';
import '../../css/u/ujlbwttzc.css';
import '../../css/w/wzoia4bzc.css';
import '../../css/w/wy07cs7eg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s5vmwfbxr"/><path class="ujlbwttzc"/><path class="wzoia4bzc"/><path class="wy07cs7eg"/></g>`,
		"fallback": "kubai-line:split-view",
	});
}

export default Component;
