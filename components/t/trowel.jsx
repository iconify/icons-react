import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ec9ev432j.css';
import '../../css/p/pnfvujbnk.css';
import '../../css/c/c-uc49qcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ec9ev432j"/><path class="pnfvujbnk"/><path class="c-uc49qcd"/></g>`,
		"fallback": "kubai-line:trowel",
	});
}

export default Component;
