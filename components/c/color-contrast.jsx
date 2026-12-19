import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ctd-u7bjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ctd-u7bjn"/>`,
		"fallback": "qingicon:color-contrast",
	});
}

export default Component;
