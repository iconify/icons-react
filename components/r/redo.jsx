import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/avp52yfsc.css';
import '../../css/p/px9sd_o-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="avp52yfsc"/><path class="px9sd_o-j"/></g>`,
		"fallback": "kubai-line:redo",
	});
}

export default Component;
