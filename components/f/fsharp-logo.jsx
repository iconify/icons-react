import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n-_k4ee4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n-_k4ee4n"/>`,
		"fallback": "kineticons:fsharp-logo",
	});
}

export default Component;
