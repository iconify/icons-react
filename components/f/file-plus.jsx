import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kczmq349v.css';
import '../../css/v/vj3k5ibor.css';
import '../../css/d/dygl0op_e.css';
import '../../css/c/c5k0q2skj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kczmq349v"/><path class="vj3k5ibor"/><path class="dygl0op_e"/><path class="c5k0q2skj"/></g>`,
		"fallback": "kubai-line:file-plus",
	});
}

export default Component;
