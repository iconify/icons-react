import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o99pc4nog.css';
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
		"content": `<g class="nrj6p8qat"><path class="o99pc4nog"/><path class="zj4zb8bbp"/><path class="mtde41gld"/></g>`,
		"fallback": "kubai-line:clipboard-copy",
	});
}

export default Component;
