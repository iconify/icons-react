import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u6jjnvbfx.css';
import '../../css/x/xjqa-resg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u6jjnvbfx"/><path class="xjqa-resg"/></g>`,
		"fallback": "kubai-line:lamp",
	});
}

export default Component;
