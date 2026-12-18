import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mt3n-qres.css';
import '../../css/n/nigx2tf5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mt3n-qres"/><path class="nigx2tf5y"/></g>`,
		"fallback": "kubai-line:kettlebell",
	});
}

export default Component;
