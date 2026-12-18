import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/ng7k4cb1d.css';
import '../../css/d/dopgvnbxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ng7k4cb1d"/><path class="dopgvnbxz"/></g>`,
		"fallback": "kubai-line:arrow-right-to-line",
	});
}

export default Component;
