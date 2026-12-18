import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rr62cmhnm.css';
import '../../css/k/kcp8j2ngq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rr62cmhnm"/><path class="kcp8j2ngq"/>`,
		"fallback": "pikaicons:facebook-duo-solid",
	});
}

export default Component;
