import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s7v1wibpe.css';
import '../../css/r/r5fopmbfr.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/x/x2mdtrbuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s7v1wibpe"/><path class="r5fopmbfr"/><path class="c48ahdn6d"/><path class="x2mdtrbuh"/></g>`,
		"fallback": "kubai-line:invoice",
	});
}

export default Component;
