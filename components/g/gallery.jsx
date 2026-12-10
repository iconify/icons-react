import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/i/iqqn36bbk.css';
import '../../css/j/j48yelbua.css';
import '../../css/l/lnnvewygg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="iqqn36bbk"/><path class="j48yelbua"/><path class="lnnvewygg"/></g>`,
		"fallback": "wordpress:gallery",
	});
}

export default Component;
