import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/li3rjccvh.css';
import '../../css/k/kms24kexj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="li3rjccvh"/><path class="kms24kexj"/></g>`,
		"fallback": "kubai-line:power",
	});
}

export default Component;
