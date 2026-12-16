import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k5qi4db2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k5qi4db2e"/>`,
		"fallback": "iconaut:file-share-off-solid",
	});
}

export default Component;
