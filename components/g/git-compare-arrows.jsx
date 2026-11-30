import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvfhklbzo.css';
import '../../css/d/dv-4gxb7i.css';
import '../../css/c/c0dp1z1iz.css';
import '../../css/f/fz-v0sr0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nvfhklbzo"/><path class="dv-4gxb7i"/><path class="c0dp1z1iz"/><path class="fz-v0sr0z"/></g>`,
		"fallback": "kubai-line:git-compare-arrows",
	});
}

export default Component;
