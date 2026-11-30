import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qzlwv_15s.css';
import '../../css/j/jn3xvh3xh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qzlwv_15s"/><path class="jn3xvh3xh"/></g>`,
		"fallback": "kubai-line:american-football",
	});
}

export default Component;
