import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ldcm8bbov.css';
import '../../css/q/qrp0u3tzf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ldcm8bbov"/><path class="qrp0u3tzf"/></g>`,
		"fallback": "kubai-line:usb",
	});
}

export default Component;
