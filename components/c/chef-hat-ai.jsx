import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kzk291fwv.css';
import '../../css/d/d4lkmubzm.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kzk291fwv"/><path class="d4lkmubzm"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:chef-hat-ai",
	});
}

export default Component;
