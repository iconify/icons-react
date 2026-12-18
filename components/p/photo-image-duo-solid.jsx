import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e8mlihbci.css';
import '../../css/n/no5pa-b4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e8mlihbci"/><path clip-rule="evenodd" class="no5pa-b4b"/>`,
		"fallback": "pikaicons:photo-image-duo-solid",
	});
}

export default Component;
