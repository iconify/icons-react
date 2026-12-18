import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tmj7b4t9k.css';
import '../../css/p/p7f7o_k_g.css';
import '../../css/q/qj2huhb-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tmj7b4t9k"/><path class="p7f7o_k_g"/><path class="qj2huhb-t"/></g>`,
		"fallback": "kubai-line:upload",
	});
}

export default Component;
