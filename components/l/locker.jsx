import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jyq-blb_p.css';
import '../../css/g/gth1omdkm.css';
import '../../css/f/ff1k2t-7r.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jyq-blb_p"/><path class="gth1omdkm"/><path class="ff1k2t-7r"/></g>`,
		"fallback": "kubai-duotone:locker",
	});
}

export default Component;
