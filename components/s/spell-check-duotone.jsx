import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qf403ubri.css';
import '../../css/t/tg1_mgbuk.css';
import '../../css/j/jru2u_b2g.css';
import '../../css/s/s0oy4llbk.css';
import '../../css/q/qq4xsqo4l.css';
import '../../css/y/ydinxmf-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qf403ubri"/><path class="tg1_mgbuk"/><path class="jru2u_b2g"/><path class="s0oy4llbk"/><path class="qq4xsqo4l"/><path class="ydinxmf-y"/></g>`,
		"fallback": "kineticons:spell-check-duotone",
	});
}

export default Component;
