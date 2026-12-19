import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iq7pf9blg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iq7pf9blg"/>`,
		"fallback": "qingicon:divider-simple-vert",
	});
}

export default Component;
