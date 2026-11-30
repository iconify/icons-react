import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gx33fob5m.css';
import '../../css/d/dwx9w6slu.css';
import '../../css/r/r9ljl70tw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gx33fob5m"/><path class="dwx9w6slu"/><path class="r9ljl70tw"/></g>`,
		"fallback": "kubai-line:arrow-down-a-z",
	});
}

export default Component;
