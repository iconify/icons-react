import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bzmi6_8sa.css';
import '../../css/s/szphw4sxc.css';
import '../../css/w/w0o7f6b0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bzmi6_8sa"/><path class="szphw4sxc"/><path class="w0o7f6b0z"/>`,
		"fallback": "pikaicons:filter-horizontal-duo-solid",
	});
}

export default Component;
