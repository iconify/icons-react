import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s1koe_xpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s1koe_xpo"/>`,
		"fallback": "qingicon:cursor-text",
	});
}

export default Component;
