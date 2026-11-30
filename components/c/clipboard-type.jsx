import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w_1ejrb8j.css';
import '../../css/b/box8bhbio.css';
import '../../css/l/lcres_bzl.css';
import '../../css/j/j0ag-hons.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w_1ejrb8j"/><path class="box8bhbio"/><path class="lcres_bzl"/><path class="j0ag-hons"/></g>`,
		"fallback": "kubai-line:clipboard-type",
	});
}

export default Component;
