import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gp0lq-onh.css';
import '../../css/g/gonyghtao.css';
import '../../css/n/n9h5_9byn.css';
import '../../css/i/i--fpj3jz.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gp0lq-onh"/><path class="gonyghtao"/><path class="n9h5_9byn"/><path class="i--fpj3jz"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:align-left-ai",
	});
}

export default Component;
