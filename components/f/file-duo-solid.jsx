import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dds1yxboi.css';
import '../../css/u/uiuvwbb-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="dds1yxboi"/><path class="uiuvwbb-n"/>`,
		"fallback": "pikaicons:file-duo-solid",
	});
}

export default Component;
