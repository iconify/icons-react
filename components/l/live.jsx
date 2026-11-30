import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o33ocnbct.css';
import '../../css/h/ha648ob3k.css';
import '../../css/u/umuzxfbpz.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="o33ocnbct"/><path class="ha648ob3k"/><path class="umuzxfbpz"/></g>`,
		"fallback": "kubai-duotone:live",
	});
}

export default Component;
