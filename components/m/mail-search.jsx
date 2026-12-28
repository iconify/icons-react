import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/ti2uimbjb.css';
import '../../css/q/qr564ib-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ti2uimbjb"/><path class="qr564ib-p"/></g>`,
		"fallback": "vadivam:mail-search",
	});
}

export default Component;
