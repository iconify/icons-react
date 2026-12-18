import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zsnn44b5w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zsnn44b5w"/>`,
		"fallback": "pikaicons:check-tick-circle-broken",
	});
}

export default Component;
