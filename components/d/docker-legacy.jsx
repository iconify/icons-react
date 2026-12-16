import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yzbtfs3un.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yzbtfs3un"/>`,
		"fallback": "thesvg:docker-legacy",
	});
}

export default Component;
