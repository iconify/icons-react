import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w3lep68-t.css';
import '../../css/z/z5nvyrbhu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w3lep68-t"/><path class="z5nvyrbhu"/>`,
		"fallback": "pikaicons:speaker-on-duo-stroke",
	});
}

export default Component;
