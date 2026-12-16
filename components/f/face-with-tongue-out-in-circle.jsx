import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ih0iwjbtc.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ih0iwjbtc"/>`,
		"fallback": "pinhead:face-with-tongue-out-in-circle",
	});
}

export default Component;
