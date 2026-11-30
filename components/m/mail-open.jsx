import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yx5rkqbfc.css';
import '../../css/x/xxkd8zr9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yx5rkqbfc"/><path class="xxkd8zr9q"/></g>`,
		"fallback": "kubai-line:mail-open",
	});
}

export default Component;
