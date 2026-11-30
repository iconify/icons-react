import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/etspeac7a.css';
import '../../css/t/t23cdabvp.css';
import '../../css/w/wy_67ibjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="etspeac7a"/><path class="t23cdabvp"/><path class="wy_67ibjc"/></g>`,
		"fallback": "kubai-line:shopping-bag-check",
	});
}

export default Component;
