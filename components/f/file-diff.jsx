import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s7v1wibpe.css';
import '../../css/j/jvi1w5grg.css';
import '../../css/p/p1tqh99-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s7v1wibpe"/><path class="jvi1w5grg"/><path class="p1tqh99-i"/></g>`,
		"fallback": "kubai-line:file-diff",
	});
}

export default Component;
