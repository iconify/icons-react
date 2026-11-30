import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pw5p9ma0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pw5p9ma0n"/>`,
		"fallback": "kineticons:icinga-logo-filled",
	});
}

export default Component;
