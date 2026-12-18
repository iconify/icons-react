import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wugtiwm7n.css';
import '../../css/x/xng-4w08c.css';
import '../../css/d/dnjq5pbwv.css';
import '../../css/i/iadgp98do.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wugtiwm7n"/><path class="xng-4w08c"/><path class="dnjq5pbwv"/><path class="iadgp98do"/></g>`,
		"fallback": "kubai-line:kanban",
	});
}

export default Component;
