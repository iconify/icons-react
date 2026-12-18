import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ej2azcnhh.css';
import '../../css/z/zktovinbx.css';
import '../../css/u/u9aswp9we.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ej2azcnhh"/><path class="zktovinbx"/><path class="u9aswp9we"/></g>`,
		"fallback": "kubai-line:lock-open",
	});
}

export default Component;
