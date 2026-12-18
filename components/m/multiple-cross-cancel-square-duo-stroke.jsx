import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lkfgyab7i.css';
import '../../css/p/p742_mbmf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lkfgyab7i"/><path class="p742_mbmf"/>`,
		"fallback": "pikaicons:multiple-cross-cancel-square-duo-stroke",
	});
}

export default Component;
