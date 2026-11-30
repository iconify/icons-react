import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/o/oh9s-6bwt.css';
import '../../css/s/ss1zmgf-m.css';
import '../../css/h/hw_sn9wmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="oh9s-6bwt"/><path class="ss1zmgf-m"/><path class="hw_sn9wmj"/></g>`,
		"fallback": "kubai-line:gallery-view",
	});
}

export default Component;
