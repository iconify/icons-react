import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uxq046b1a.css';
import '../../css/h/h3j7ihgrv.css';
import '../../css/m/monk9kbou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uxq046b1a"/><path class="h3j7ihgrv"/><path class="monk9kbou"/></g>`,
		"fallback": "kubai-line:face-mask",
	});
}

export default Component;
