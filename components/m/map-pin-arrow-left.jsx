import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uckbsy6sx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uckbsy6sx"/>`,
		"fallback": "qingicon:map-pin-arrow-left",
	});
}

export default Component;
