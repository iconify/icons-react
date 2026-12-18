import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m64g8mbte.css';
import '../../css/t/t6zdfx6dy.css';
import '../../css/h/h6cva1n-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m64g8mbte"/><path class="t6zdfx6dy"/><path class="h6cva1n-h"/></g>`,
		"fallback": "kubai-line:burger",
	});
}

export default Component;
