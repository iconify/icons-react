import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/havhdsb5t.css';
import '../../css/u/ujv9nob0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="havhdsb5t"/><path class="ujv9nob0s"/>`,
		"fallback": "pikaicons:file-02-duo-stroke",
	});
}

export default Component;
