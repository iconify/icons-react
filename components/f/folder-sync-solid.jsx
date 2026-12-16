import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qdf4uhb6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qdf4uhb6v"/>`,
		"fallback": "withicons:folder-sync-solid",
	});
}

export default Component;
