import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xcc4fpbpw.css';
import '../../css/u/uzjskcbad.css';
import '../../css/d/didmv4rqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xcc4fpbpw"/><path class="uzjskcbad"/><path class="didmv4rqr"/>`,
		"fallback": "pikaicons:camera-contrast",
	});
}

export default Component;
