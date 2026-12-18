import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/etfannb0x.css';
import '../../css/p/pxhjqtbsv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="etfannb0x"/><path class="pxhjqtbsv"/></g>`,
		"fallback": "kubai-line:floor-lamp",
	});
}

export default Component;
