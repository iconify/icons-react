import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ifrai5szi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ifrai5szi"/>`,
		"fallback": "fmicon:direct-right-broken",
	});
}

export default Component;
