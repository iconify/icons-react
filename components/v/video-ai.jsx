import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t8ct38leu.css';
import '../../css/m/mwjg0rbke.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t8ct38leu"/><path class="mwjg0rbke"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:video-ai",
	});
}

export default Component;
