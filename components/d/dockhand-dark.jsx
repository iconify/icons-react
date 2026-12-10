import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/af53s65se.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="af53s65se"/>`,
		"fallback": "selfhst:dockhand-dark",
	});
}

export default Component;
