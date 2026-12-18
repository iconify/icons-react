import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o73zni5xg.css';
import '../../css/j/jle-35tdx.css';
import '../../css/a/a5jl5dm8k.css';
import '../../css/s/su41rpb-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o73zni5xg"/><path class="jle-35tdx"/><path class="a5jl5dm8k"/><path class="su41rpb-s"/></g>`,
		"fallback": "kubai-line:contact-book",
	});
}

export default Component;
