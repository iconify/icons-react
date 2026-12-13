import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v6tlx1bgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v6tlx1bgc"/>`,
		"fallback": "cbi:ikea-bilresa-dual-button",
	});
}

export default Component;
