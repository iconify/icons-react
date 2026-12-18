import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t7vpy_bdz.css';
import '../../css/r/r198qjbxg.css';
import '../../css/b/bwn5z-b-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t7vpy_bdz"/><path class="r198qjbxg"/><path class="bwn5z-b-w"/></g>`,
		"fallback": "kubai-line:trophy",
	});
}

export default Component;
