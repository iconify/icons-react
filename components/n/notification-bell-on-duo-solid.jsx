import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z4ckdeskv.css';
import '../../css/n/nvse__bpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z4ckdeskv"/><path clip-rule="evenodd" class="nvse__bpo"/>`,
		"fallback": "pikaicons:notification-bell-on-duo-solid",
	});
}

export default Component;
