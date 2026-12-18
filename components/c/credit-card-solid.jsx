import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ywttkpgfq.css';
import '../../css/z/z_o5voskt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ywttkpgfq"/><path clip-rule="evenodd" class="z_o5voskt"/>`,
		"fallback": "pikaicons:credit-card-solid",
	});
}

export default Component;
