import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oonb0epkc.css';
import '../../css/i/irugn3voi.css';
import '../../css/i/i2k0lccki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oonb0epkc"/><path class="irugn3voi"/><path class="i2k0lccki"/></g>`,
		"fallback": "kubai-line:voicemail",
	});
}

export default Component;
