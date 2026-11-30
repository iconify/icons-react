import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mj5s13rae.css';
import '../../css/v/vi7bywbwq.css';
import '../../css/t/tnspednvf.css';
import '../../css/e/ex7g_1qkw.css';
import '../../css/c/cxjf4bc6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mj5s13rae"/><path class="vi7bywbwq"/><path class="tnspednvf"/><path class="ex7g_1qkw"/><path class="cxjf4bc6z"/></g>`,
		"fallback": "kineticons:galaxy",
	});
}

export default Component;
