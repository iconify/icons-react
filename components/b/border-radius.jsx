import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q7b4bnbxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q7b4bnbxn"/>`,
		"fallback": "qingicon:border-radius",
	});
}

export default Component;
