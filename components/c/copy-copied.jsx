import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rnh2wkbjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rnh2wkbjx"/>`,
		"fallback": "pikaicons:copy-copied",
	});
}

export default Component;
