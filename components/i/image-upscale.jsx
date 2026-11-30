import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xxbp8zb0j.css';
import '../../css/x/xrudjobxt.css';
import '../../css/c/ckmwcw7-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xxbp8zb0j"/><path class="xrudjobxt"/><path class="ckmwcw7-h"/></g>`,
		"fallback": "kubai-line:image-upscale",
	});
}

export default Component;
