import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qqmtsooyn.css';
import '../../css/x/xh27x7bxu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qqmtsooyn"/><path class="xh27x7bxu"/></g>`,
		"fallback": "kubai-line:stethoscope",
	});
}

export default Component;
