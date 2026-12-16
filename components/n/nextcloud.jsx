import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gngm3u9yn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gngm3u9yn"/>`,
		"fallback": "cbi:nextcloud",
	});
}

export default Component;
