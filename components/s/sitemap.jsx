import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zwko3rb-r.css';
import '../../css/w/wi2ialb8s.css';
import '../../css/n/nqnbdac0p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zwko3rb-r"/><path class="wi2ialb8s"/><path class="nqnbdac0p"/></g>`,
		"fallback": "kubai-line:sitemap",
	});
}

export default Component;
