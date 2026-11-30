import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fnpc2_bgk.css';
import '../../css/x/xtte1nk9s.css';
import '../../css/g/gagfwfb5f.css';
import '../../css/n/n44x6hbho.css';
import '../../css/s/slnrswbaj.css';
import '../../css/v/vmdhctsss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fnpc2_bgk"/><path class="xtte1nk9s"/><path class="gagfwfb5f"/><path class="n44x6hbho"/><path class="slnrswbaj"/><path class="vmdhctsss"/></g>`,
		"fallback": "kineticons:pointer-duotone",
	});
}

export default Component;
