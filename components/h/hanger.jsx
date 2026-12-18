import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e2-92lsyo.css';
import '../../css/z/z_-x2qdye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e2-92lsyo"/><path class="z_-x2qdye"/></g>`,
		"fallback": "kubai-line:hanger",
	});
}

export default Component;
