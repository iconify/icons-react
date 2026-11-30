import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t8hqqactl.css';
import '../../css/i/i58tk4-wx.css';
import '../../css/a/a5_-g0b0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t8hqqactl"/><path class="t8hqqactl"/><path class="i58tk4-wx"/><path class="a5_-g0b0r"/></g>`,
		"fallback": "kineticons:megaphone-duotone",
	});
}

export default Component;
