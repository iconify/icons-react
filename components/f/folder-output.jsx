import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f2i8vvxqo.css';
import '../../css/p/pv165b9hq.css';
import '../../css/m/mrkeg3bqe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f2i8vvxqo"/><path class="pv165b9hq"/><path class="mrkeg3bqe"/></g>`,
		"fallback": "kubai-line:folder-output",
	});
}

export default Component;
