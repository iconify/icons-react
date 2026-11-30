import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yublfibgm.css';
import '../../css/l/lss-s8b_a.css';
import '../../css/t/t_hl83buc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yublfibgm"/><path class="lss-s8b_a"/><path class="t_hl83buc"/></g>`,
		"fallback": "kineticons:folder-code",
	});
}

export default Component;
