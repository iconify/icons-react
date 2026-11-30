import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/c/cws4l7bvn.css';
import '../../css/r/r9m5pabcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="cws4l7bvn"/><path class="r9m5pabcn"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:square-chevrons-down-duotone",
	});
}

export default Component;
