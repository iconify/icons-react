import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9gvko_6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y9gvko_6o"/>`,
		"fallback": "qingicon:lightning-2-off",
	});
}

export default Component;
