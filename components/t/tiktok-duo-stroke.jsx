import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/at38rubho.css';
import '../../css/s/szt6wbc2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="at38rubho"/><path class="szt6wbc2w"/>`,
		"fallback": "pikaicons:tiktok-duo-stroke",
	});
}

export default Component;
