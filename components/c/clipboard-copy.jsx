import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t0q-8i23w.css';
import '../../css/z/zj4zb8bbp.css';
import '../../css/m/mtde41gld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t0q-8i23w"/><path class="zj4zb8bbp"/><path class="mtde41gld"/></g>`,
		"fallback": "kubai-line:clipboard-copy",
	});
}

export default Component;
