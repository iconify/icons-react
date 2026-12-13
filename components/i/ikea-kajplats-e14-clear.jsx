import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/atc0xibgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="atc0xibgq"/>`,
		"fallback": "cbi:ikea-kajplats-e14-clear",
	});
}

export default Component;
