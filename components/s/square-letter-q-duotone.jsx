import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/c/c-is5pb0b.css';
import '../../css/d/dr4xikw2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="c-is5pb0b"/><path class="dr4xikw2o"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:square-letter-q-duotone",
	});
}

export default Component;
