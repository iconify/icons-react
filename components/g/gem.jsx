import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o5-y3cb0w.css';
import '../../css/a/a8vpa8bgt.css';
import '../../css/v/vkkm2cb8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o5-y3cb0w"/><path class="a8vpa8bgt"/><path class="vkkm2cb8i"/></g>`,
		"fallback": "kubai-line:gem",
	});
}

export default Component;
