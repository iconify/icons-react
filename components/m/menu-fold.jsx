import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/it4eh0pmg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="it4eh0pmg"/>`,
		"fallback": "qingicon:menu-fold",
	});
}

export default Component;
