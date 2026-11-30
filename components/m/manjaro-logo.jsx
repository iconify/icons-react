import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/avthrgb3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="avthrgb3j"/>`,
		"fallback": "kineticons:manjaro-logo",
	});
}

export default Component;
