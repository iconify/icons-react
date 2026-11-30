import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kk4opfc8i.css';
import '../../css/w/whibp2hhy.css';
import '../../css/j/j762dt0ti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kk4opfc8i"/><path class="whibp2hhy"/><path class="j762dt0ti"/></g>`,
		"fallback": "kubai-line:armchair",
	});
}

export default Component;
