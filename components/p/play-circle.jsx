import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fi7sul62q.css';
import '../../css/g/gp1-isbqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fi7sul62q"/><path class="gp1-isbqy"/>`,
		"fallback": "pikaicons:play-circle",
	});
}

export default Component;
