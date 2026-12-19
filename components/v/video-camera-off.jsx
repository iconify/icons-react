import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tiaw5qenc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tiaw5qenc"/>`,
		"fallback": "qingicon:video-camera-off",
	});
}

export default Component;
