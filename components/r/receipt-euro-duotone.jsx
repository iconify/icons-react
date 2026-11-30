import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kgj-2cc9w.css';
import '../../css/l/ljnvxnbcz.css';
import '../../css/g/g5wa7kbrn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kgj-2cc9w"/><path class="ljnvxnbcz"/><path class="kgj-2cc9w"/><path class="g5wa7kbrn"/></g>`,
		"fallback": "kineticons:receipt-euro-duotone",
	});
}

export default Component;
