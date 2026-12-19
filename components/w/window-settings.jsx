import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/imnp05bot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="imnp05bot"/>`,
		"fallback": "qingicon:window-settings",
	});
}

export default Component;
