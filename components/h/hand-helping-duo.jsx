import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ciqxuobdw.css';
import '../../css/q/qobyozbzn.css';
import '../../css/l/lynhsacji.css';
import '../../css/y/yb469hb_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ciqxuobdw"/><path class="qobyozbzn wm-a"/><path class="lynhsacji"/><path class="yb469hb_v"/></g>`,
		"fallback": "withicons:hand-helping-duo",
	});
}

export default Component;
