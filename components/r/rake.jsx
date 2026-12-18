import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j9l-cvb7m.css';
import '../../css/t/tcncc9b5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j9l-cvb7m"/><path class="tcncc9b5q"/></g>`,
		"fallback": "kubai-line:rake",
	});
}

export default Component;
