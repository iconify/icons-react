import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/c2u2kw6uq.css';
import '../../css/g/ghm0iobys.css';
import '../../css/o/ok2qltboz.css';
import '../../css/p/pj4wxwbjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="c2u2kw6uq"/><path class="ghm0iobys"/><path class="ok2qltboz"/><path class="pj4wxwbjh"/></g>`,
		"fallback": "matita:cherry",
	});
}

export default Component;
