import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dsqkc3b9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dsqkc3b9f"/>`,
		"fallback": "meteor-icons:microphone-off",
	});
}

export default Component;
