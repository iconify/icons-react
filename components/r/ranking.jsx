import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p96kyr1ae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p96kyr1ae"/>`,
		"fallback": "qingicon:ranking",
	});
}

export default Component;
