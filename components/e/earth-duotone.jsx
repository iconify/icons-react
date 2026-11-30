import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/b/bxxkd5ujx.css';
import '../../css/g/gj1vlub9u.css';
import '../../css/y/yvzy9sh_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="bxxkd5ujx"/><path class="gj1vlub9u"/><path class="yvzy9sh_m"/><path class="n1xnc4fyw"/></g>`,
		"fallback": "kineticons:earth-duotone",
	});
}

export default Component;
