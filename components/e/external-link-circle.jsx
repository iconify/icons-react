import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hbc1j8nss.css';
import '../../css/r/rd4klzbgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hbc1j8nss"/><path class="rd4klzbgl"/></g>`,
		"fallback": "kubai-line:external-link-circle",
	});
}

export default Component;
