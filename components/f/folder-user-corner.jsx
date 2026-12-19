import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bq58g_b9j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bq58g_b9j"/>`,
		"fallback": "qingicon:folder-user-corner",
	});
}

export default Component;
