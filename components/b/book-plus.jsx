import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d_-ds_y3k.css';
import '../../css/s/sn2u_y__o.css';
import '../../css/i/idia3yrow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d_-ds_y3k"/><path class="sn2u_y__o"/><path class="idia3yrow"/></g>`,
		"fallback": "kubai-line:book-plus",
	});
}

export default Component;
