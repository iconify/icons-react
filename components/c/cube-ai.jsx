import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lzc9o5mqh.css';
import '../../css/r/rbm7zxbht.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lzc9o5mqh"/><path class="rbm7zxbht"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:cube-ai",
	});
}

export default Component;
