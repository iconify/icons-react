import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u4u9d1-mz.css';
import '../../css/y/yygc98sob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u4u9d1-mz"/><path class="yygc98sob"/></g>`,
		"fallback": "kubai-line:chevrons-right-left",
	});
}

export default Component;
