import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qovq7tbqz.css';
import '../../css/n/n4eh0abzx.css';
import '../../css/g/gepjy2b-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qovq7tbqz"/><path class="n4eh0abzx"/><path class="gepjy2b-x"/></g>`,
		"fallback": "kubai-line:trackpad",
	});
}

export default Component;
