import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s04rni6wr.css';
import '../../css/d/d-e4k4xjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s04rni6wr"/><path class="d-e4k4xjt"/></g>`,
		"fallback": "kubai-line:award",
	});
}

export default Component;
