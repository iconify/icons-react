import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dc9so1h3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dc9so1h3g"/>`,
		"fallback": "siunta:size-guide",
	});
}

export default Component;
