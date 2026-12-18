import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a75nhcbxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a75nhcbxa"/>`,
		"fallback": "pikaicons:nft",
	});
}

export default Component;
