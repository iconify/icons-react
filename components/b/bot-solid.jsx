import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pkco-fhtq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="pkco-fhtq"/>`,
		"fallback": "pikaicons:bot-solid",
	});
}

export default Component;
