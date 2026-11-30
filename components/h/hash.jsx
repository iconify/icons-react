import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cfaab4b5u.css';
import '../../css/p/puxuo_b7l.css';
import '../../css/w/won7mvwkf.css';
import '../../css/o/opd7-jwhq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cfaab4b5u"/><path class="puxuo_b7l"/><path class="won7mvwkf"/><path class="opd7-jwhq"/></g>`,
		"fallback": "kineticons:hash",
	});
}

export default Component;
