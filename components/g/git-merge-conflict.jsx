import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c8f1rsbff.css';
import '../../css/u/uizlvbbfb.css';
import '../../css/r/ro4ygg6ih.css';
import '../../css/b/b0h_csbxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c8f1rsbff"/><path class="uizlvbbfb"/><path class="ro4ygg6ih"/><path class="b0h_csbxz"/></g>`,
		"fallback": "kubai-line:git-merge-conflict",
	});
}

export default Component;
