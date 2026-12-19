import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aan-czboe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aan-czboe"/>`,
		"fallback": "qingicon:squares-union-arrow-down-right",
	});
}

export default Component;
