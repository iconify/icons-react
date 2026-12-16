import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vcc5oabtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vcc5oabtr"/>`,
		"fallback": "meteor-icons:brackets-angled",
	});
}

export default Component;
