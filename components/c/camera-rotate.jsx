import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mcj5q3bmy.css';
import '../../css/b/b4laqw7tc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mcj5q3bmy"/><path class="b4laqw7tc"/></g>`,
		"fallback": "kubai-line:camera-rotate",
	});
}

export default Component;
