import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tq96j1b2x.css';
import '../../css/a/ad2dljbzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tq96j1b2x"/><path class="ad2dljbzc"/></g>`,
		"fallback": "kubai-line:log-in",
	});
}

export default Component;
