import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/ma7ewhb6u.css';
import '../../css/e/e_29hit8n.css';
import '../../css/u/u0hz7cc9x.css';
import '../../css/a/a129qk3eg.css';
import '../../css/h/h4psxrlpk.css';
import '../../css/w/wpoy4hbsa.css';
import '../../css/x/x9ahn40kq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ma7ewhb6u"/><path class="e_29hit8n"/><path class="u0hz7cc9x"/><path class="a129qk3eg"/><path class="h4psxrlpk"/><path class="wpoy4hbsa"/><path class="x9ahn40kq"/></g>`,
		"fallback": "kineticons:radiation-filled",
	});
}

export default Component;
