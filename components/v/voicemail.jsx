import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/eci-lj2kn.css';
import '../../css/n/nxkk4abue.css';
import '../../css/u/ur_2ux6kf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="eci-lj2kn"/><path class="nxkk4abue"/><path class="ur_2ux6kf"/></g>`,
		"fallback": "kubai-line:voicemail",
	});
}

export default Component;
