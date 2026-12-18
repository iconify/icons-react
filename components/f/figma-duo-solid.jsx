import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p-tjw2yxe.css';
import '../../css/x/xpetx2bhi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p-tjw2yxe"/><path class="xpetx2bhi"/>`,
		"fallback": "pikaicons:figma-duo-solid",
	});
}

export default Component;
