import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y1cwt6k7f.css';
import '../../css/z/z-b9c9wdn.css';
import '../../css/w/wdomd2bmg.css';
import '../../css/o/oebawzvnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y1cwt6k7f"/><path class="z-b9c9wdn"/><path class="wdomd2bmg"/><path class="oebawzvnb"/></g>`,
		"fallback": "kubai-line:chart-network",
	});
}

export default Component;
