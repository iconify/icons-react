import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mgxi30b2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mgxi30b2w"/>`,
		"fallback": "qingicon:timer-simple",
	});
}

export default Component;
