import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zdiw1wg8u.css';
import '../../css/j/jbp496b2r.css';
import '../../css/d/dyi7jvbcs.css';
import '../../css/j/jlmk075wa.css';
import '../../css/l/lmlnicbkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wm-k zdiw1wg8u"/><path class="jbp496b2r wm-k"/><path class="dyi7jvbcs wm-k"/><path class="jlmk075wa wm-a"/><path class="lmlnicbkp wm-a"/></g>`,
		"fallback": "withicons:lasso-duo",
	});
}

export default Component;
