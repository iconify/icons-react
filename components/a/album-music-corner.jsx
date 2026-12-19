import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yin-e6h0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yin-e6h0z"/>`,
		"fallback": "qingicon:album-music-corner",
	});
}

export default Component;
