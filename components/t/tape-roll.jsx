import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h8qdtnb0w.css';
import '../../css/e/ej_ab1nyo.css';
import '../../css/m/mqybz5g0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h8qdtnb0w"/><path class="ej_ab1nyo"/><path class="mqybz5g0r"/></g>`,
		"fallback": "kubai-line:tape-roll",
	});
}

export default Component;
