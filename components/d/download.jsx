import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z0d3e9f2r.css';
import '../../css/k/kuunj5bfj.css';
import '../../css/t/t54foqbtf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z0d3e9f2r"/><path class="kuunj5bfj"/><path class="t54foqbtf"/></g>`,
		"fallback": "kubai-line:download",
	});
}

export default Component;
