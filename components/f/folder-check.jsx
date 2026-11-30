import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ekc0gwsij.css';
import '../../css/q/qnmuotblz.css';
import '../../css/q/qfa68ypzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ekc0gwsij"/><path class="qnmuotblz"/><path class="qfa68ypzz"/></g>`,
		"fallback": "kubai-line:folder-check",
	});
}

export default Component;
