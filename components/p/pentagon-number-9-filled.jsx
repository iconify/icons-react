import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vft395-3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vft395-3a"/>`,
		"fallback": "tabler:pentagon-number-9-filled",
	});
}

export default Component;
