import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kv0el6bzr.css';
import '../../css/j/jvzrrsfai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kv0el6bzr"/><path class="jvzrrsfai"/></g>`,
		"fallback": "kubai-line:diamond-minus",
	});
}

export default Component;
