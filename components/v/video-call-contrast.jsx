import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g_-_5ubnk.css';
import '../../css/g/gqu9f-bjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g_-_5ubnk"/><path class="gqu9f-bjl"/>`,
		"fallback": "pikaicons:video-call-contrast",
	});
}

export default Component;
