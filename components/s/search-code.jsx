import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wowe9jk4g.css';
import '../../css/u/u9box-_2l.css';
import '../../css/g/gy7nq373c.css';
import '../../css/p/pszbcab6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wowe9jk4g"/><path class="u9box-_2l"/><path class="gy7nq373c"/><path class="pszbcab6s"/></g>`,
		"fallback": "matita:search-code",
	});
}

export default Component;
