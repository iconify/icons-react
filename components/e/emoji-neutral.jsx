import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/flz25bfaf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="flz25bfaf"/>`,
		"fallback": "qingicon:emoji-neutral",
	});
}

export default Component;
