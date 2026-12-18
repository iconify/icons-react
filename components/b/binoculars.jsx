import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lbm48k3hu.css';
import '../../css/c/cy63ykpbj.css';
import '../../css/c/cavbkaccq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lbm48k3hu"/><path class="cy63ykpbj"/><path class="cavbkaccq"/></g>`,
		"fallback": "kubai-line:binoculars",
	});
}

export default Component;
