import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sta4ecb9e.css';
import '../../css/l/l3nb-k09w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sta4ecb9e"/><path class="l3nb-k09w"/></g>`,
		"fallback": "kubai-line:thumbs-down",
	});
}

export default Component;
