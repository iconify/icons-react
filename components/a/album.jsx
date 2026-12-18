import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q6z74kbas.css';
import '../../css/a/a-aw-ccvv.css';
import '../../css/e/evg10_3fj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q6z74kbas"/><path class="a-aw-ccvv"/><path class="evg10_3fj"/></g>`,
		"fallback": "kubai-line:album",
	});
}

export default Component;
