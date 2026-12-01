import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/glfu_ra0r.css';
import '../../css/l/l0a5jxbmk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="glfu_ra0r"/><path class="l0a5jxbmk"/></g>`,
		"fallback": "tabler:physiotherapist",
	});
}

export default Component;
