import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iw4el70hf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iw4el70hf"/>`,
		"fallback": "tabler:traffic-lights-filled",
	});
}

export default Component;
