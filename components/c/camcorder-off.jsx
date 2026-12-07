import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p1vp3ibcq.css';
import '../../css/z/za4h2dbjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p1vp3ibcq"/><path class="za4h2dbjd"/></g>`,
		"fallback": "lucide:camcorder-off",
	});
}

export default Component;
