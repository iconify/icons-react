import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ipkelzb-c.css';
import '../../css/d/drwliwl_x.css';
import '../../css/m/minhdoa6b.css';
import '../../css/n/n31ng1brf.css';
import '../../css/b/bgz-cjbhy.css';
import '../../css/m/mmjov906z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ipkelzb-c"/><path class="drwliwl_x"/><path class="minhdoa6b"/><path class="n31ng1brf"/><path class="bgz-cjbhy"/><path class="mmjov906z"/></g>`,
		"fallback": "kineticons:waves-vertical-duotone",
	});
}

export default Component;
