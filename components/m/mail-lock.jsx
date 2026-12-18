import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q6l6--7va.css';
import '../../css/f/f4uq7b6mj.css';
import '../../css/w/w4ej3cc4q.css';
import '../../css/a/ae-_kpgkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q6l6--7va"/><path class="f4uq7b6mj"/><path class="w4ej3cc4q"/><path class="ae-_kpgkt"/></g>`,
		"fallback": "kubai-line:mail-lock",
	});
}

export default Component;
