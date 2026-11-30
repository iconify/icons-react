import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sujdymbki.css';
import '../../css/n/nhybhbc9j.css';
import '../../css/b/byw_anbuo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sujdymbki"/><path class="nhybhbc9j"/><path class="byw_anbuo"/></g>`,
		"fallback": "kubai-line:boxing-glove",
	});
}

export default Component;
