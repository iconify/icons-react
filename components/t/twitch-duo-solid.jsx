import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kek6g6b-t.css';
import '../../css/q/qr9t9ibcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kek6g6b-t"/><path class="qr9t9ibcd"/>`,
		"fallback": "pikaicons:twitch-duo-solid",
	});
}

export default Component;
