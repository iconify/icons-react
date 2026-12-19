import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vw289p62f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vw289p62f"/>`,
		"fallback": "qingicon:video-camera-plus",
	});
}

export default Component;
