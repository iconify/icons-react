import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p6n0e4bal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p6n0e4bal"/>`,
		"fallback": "kineticons:bitbucket-logo",
	});
}

export default Component;
