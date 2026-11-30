import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n09nw43ku.css';
import '../../css/i/i5qdntbhh.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n09nw43ku"/><path class="i5qdntbhh"/></g>`,
		"fallback": "kubai-duotone:rainbow",
	});
}

export default Component;
