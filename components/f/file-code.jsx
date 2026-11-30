import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s7v1wibpe.css';
import '../../css/r/rvkysib7v.css';
import '../../css/q/q8hotjt_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s7v1wibpe"/><path class="rvkysib7v"/><path class="q8hotjt_n"/></g>`,
		"fallback": "kubai-line:file-code",
	});
}

export default Component;
