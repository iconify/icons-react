import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r9psgzbtf.css';
import '../../css/z/zsof1lw4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="r9psgzbtf"/><path class="zsof1lw4z"/>`,
		"fallback": "pikaicons:crypto-currency-solana-duo-solid",
	});
}

export default Component;
