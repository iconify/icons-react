import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bij794wem.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bij794wem"/>`,
		"fallback": "tabler:conjunction",
	});
}

export default Component;
