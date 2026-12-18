import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v5o5y-rat.css';
import '../../css/k/kj-x2pb9t.css';
import '../../css/w/wiu5jbp6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v5o5y-rat"/><path class="kj-x2pb9t"/><path class="wiu5jbp6q"/>`,
		"fallback": "pikaicons:music-beam-note-duo-solid",
	});
}

export default Component;
