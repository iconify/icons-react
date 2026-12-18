import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c6_atlbbz.css';
import '../../css/c/cy1x1h35w.css';
import '../../css/t/tjdq73kja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c6_atlbbz"/><path class="cy1x1h35w"/><path class="tjdq73kja"/></g>`,
		"fallback": "kubai-line:folder-archive",
	});
}

export default Component;
