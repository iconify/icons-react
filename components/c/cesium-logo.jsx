import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fl5p3mb1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fl5p3mb1k"/>`,
		"fallback": "kineticons:cesium-logo",
	});
}

export default Component;
