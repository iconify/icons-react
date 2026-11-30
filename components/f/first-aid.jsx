import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hpu9ibbjf.css';
import '../../css/s/s36ocdbwf.css';
import '../../css/w/wy3gwccvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hpu9ibbjf"/><path class="s36ocdbwf"/><path class="wy3gwccvh"/></g>`,
		"fallback": "kubai-line:first-aid",
	});
}

export default Component;
