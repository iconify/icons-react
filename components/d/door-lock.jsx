import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s3rf7pb2p.css';
import '../../css/n/n_h7wjo6c.css';
import '../../css/a/a3ze37fox.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s3rf7pb2p"/><path class="n_h7wjo6c wm-a"/><path class="a3ze37fox wm-s"/></g>`,
		"fallback": "withicons:door-lock",
	});
}

export default Component;
