import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lwkpc8b0u.css';
import '../../css/s/s9dapvbap.css';
import '../../css/r/r1i0xrbtx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lwkpc8b0u"/><path class="s9dapvbap"/><path class="r1i0xrbtx"/>`,
		"fallback": "pikaicons:user-plus-duo-solid",
	});
}

export default Component;
