import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/upohlt1ct.css';
import '../../css/t/t3oid2p6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="upohlt1ct"/><path class="t3oid2p6r"/></g>`,
		"fallback": "kubai-line:ungroup",
	});
}

export default Component;
