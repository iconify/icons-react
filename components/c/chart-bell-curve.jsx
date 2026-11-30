import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/p/px4sbcbog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="asiyx6b6t"/><path class="px4sbcbog"/></g>`,
		"fallback": "kubai-line:chart-bell-curve",
	});
}

export default Component;
