import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/th848ig-a.css';
import '../../css/a/a_uofzdcb.css';
import '../../css/z/zxdowibgx.css';
import '../../css/p/pbpibubwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="th848ig-a"/><path class="a_uofzdcb"/><path class="a_uofzdcb"/><path class="zxdowibgx"/><path class="pbpibubwm"/></g>`,
		"fallback": "kineticons:mail-pen-duotone",
	});
}

export default Component;
