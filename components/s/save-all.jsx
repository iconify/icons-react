import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iuhk-ccgt.css';
import '../../css/u/u5lp0rbqq.css';
import '../../css/h/h_nr0tcpr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="iuhk-ccgt"/><path class="u5lp0rbqq"/><path class="h_nr0tcpr"/></g>`,
		"fallback": "kubai-line:save-all",
	});
}

export default Component;
