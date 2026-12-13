import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gtdb47vch.css';
import '../../css/h/h5-2ck_2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gtdb47vch secondary"/><path class="h5-2ck_2p primary"/></g>`,
		"fallback": "iconaut:flashcards-duotone",
	});
}

export default Component;
