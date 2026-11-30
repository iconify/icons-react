import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ejyrdzagj.css';
import '../../css/l/lh7ekd_nb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ejyrdzagj"/><path class="lh7ekd_nb"/></g>`,
		"fallback": "kubai-line:megaphone",
	});
}

export default Component;
