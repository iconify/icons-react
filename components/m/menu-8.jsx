import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nq4cmzban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nq4cmzban"/>`,
		"fallback": "qingicon:menu-8",
	});
}

export default Component;
