import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ot97cnnjp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ot97cnnjp"/>`,
		"fallback": "tabler:sparkle-2-filled",
	});
}

export default Component;
