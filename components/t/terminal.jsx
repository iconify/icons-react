import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xf3vg7b9r.css';
import '../../css/s/s7d257bku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><rect class="xf3vg7b9r"/><path class="s7d257bku"/></g>`,
		"fallback": "struq:terminal",
	});
}

export default Component;
