import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qr89mzbwz.css';
import '../../css/x/xonyxbh8a.css';
import '../../css/p/pz7674esk.css';
import '../../css/l/lc5x2ibfk.css';
import '../../css/o/ohoen2bpb.css';
import '../../css/a/acdzs7-0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qr89mzbwz"/><path class="xonyxbh8a"/><path class="pz7674esk"/><path class="lc5x2ibfk"/><path class="ohoen2bpb"/><path class="acdzs7-0b"/></g>`,
		"fallback": "kineticons:click-filled",
	});
}

export default Component;
