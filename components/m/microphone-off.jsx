import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yt70gaczl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yt70gaczl"/>`,
		"fallback": "meteor-icons:microphone-off",
	});
}

export default Component;
