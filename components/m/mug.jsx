import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r6sdt2vpc.css';
import '../../css/u/u97i-n_zr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r6sdt2vpc"/><path class="u97i-n_zr"/></g>`,
		"fallback": "kubai-line:mug",
	});
}

export default Component;
