import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nw0enlb_o.css';
import '../../css/u/ubpv_jb4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nw0enlb_o"/><path class="ubpv_jb4o"/></g>`,
		"fallback": "tabler:utility-trailer",
	});
}

export default Component;
