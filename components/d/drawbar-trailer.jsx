import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/st5b4vn0n.css';
import '../../css/k/k2a_9wb1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="st5b4vn0n"/><path class="k2a_9wb1w"/></g>`,
		"fallback": "tabler:drawbar-trailer",
	});
}

export default Component;
