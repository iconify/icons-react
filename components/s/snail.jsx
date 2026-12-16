import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r6dyf2btn.css';
import '../../css/h/huii42bll.css';
import '../../css/l/lbzn__p0b.css';
import '../../css/b/b4q3dib2k.css';
import '../../css/q/q5bm3s6gh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r6dyf2btn wm-k"/><path class="huii42bll wm-k"/><path class="lbzn__p0b wm-a"/><circle class="b4q3dib2k wm-a"/><circle class="q5bm3s6gh wm-a"/></g>`,
		"fallback": "withicons:snail",
	});
}

export default Component;
