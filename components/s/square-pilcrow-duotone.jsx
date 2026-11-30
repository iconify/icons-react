import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/k/kaxae3c8b.css';
import '../../css/w/w_jkatblo.css';
import '../../css/s/sunqexbsa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="kaxae3c8b"/><path class="w_jkatblo"/><path class="sunqexbsa"/></g>`,
		"fallback": "kineticons:square-pilcrow-duotone",
	});
}

export default Component;
