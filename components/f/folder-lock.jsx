import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dvn0ecb3z.css';
import '../../css/s/sbm8yibxz.css';
import '../../css/e/e_95z7b7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dvn0ecb3z"/><path class="sbm8yibxz"/><path class="e_95z7b7n"/></g>`,
		"fallback": "kubai-line:folder-lock",
	});
}

export default Component;
