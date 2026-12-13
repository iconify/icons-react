import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i4euk18xy.css';
import '../../css/u/uqm7hc_3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i4euk18xy"/><path class="uqm7hc_3s"/></g>`,
		"fallback": "lucide:mountain-snow",
	});
}

export default Component;
