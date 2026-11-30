import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s7v1wibpe.css';
import '../../css/v/vft0ptgll.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/l/lenxas28x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s7v1wibpe"/><path class="vft0ptgll"/><path class="c48ahdn6d"/><path class="lenxas28x"/></g>`,
		"fallback": "kubai-line:file-text",
	});
}

export default Component;
