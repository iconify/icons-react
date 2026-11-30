import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z8g2jgblp.css';
import '../../css/w/wew0vnk_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z8g2jgblp"/><path class="wew0vnk_n"/></g>`,
		"fallback": "kineticons:plus-sign",
	});
}

export default Component;
