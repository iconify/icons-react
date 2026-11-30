import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kq855ixkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kq855ixkf"/>`,
		"fallback": "kineticons:nginx-logo",
	});
}

export default Component;
