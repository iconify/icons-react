import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k8d7bd2_j.css';
import '../../css/g/gnzsd0nbc.css';
import '../../css/c/c7f6jg4mz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k8d7bd2_j"/><path class="gnzsd0nbc"/><path class="c7f6jg4mz"/></g>`,
		"fallback": "kubai-line:chair",
	});
}

export default Component;
