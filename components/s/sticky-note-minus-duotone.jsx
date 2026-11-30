import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r6r2xpbcu.css';
import '../../css/z/zmuljubko.css';
import '../../css/j/j2mr_t40m.css';
import '../../css/o/ogac021hk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r6r2xpbcu"/><path class="zmuljubko"/><path class="j2mr_t40m"/><path class="ogac021hk"/></g>`,
		"fallback": "kineticons:sticky-note-minus-duotone",
	});
}

export default Component;
