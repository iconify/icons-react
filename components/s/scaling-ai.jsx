import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dwiv9abrc.css';
import '../../css/p/pagr0ibhp.css';
import '../../css/u/une7tebir.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dwiv9abrc"/><path class="pagr0ibhp"/><path class="une7tebir"/><path class="jpu8wybpy"/></g>`,
		"fallback": "kubai-line:scaling-ai",
	});
}

export default Component;
