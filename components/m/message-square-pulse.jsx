import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mvl9wqbxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mvl9wqbxg"/>`,
		"fallback": "qingicon:message-square-pulse",
	});
}

export default Component;
