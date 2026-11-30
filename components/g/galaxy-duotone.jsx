import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kw1fg8b_e.css';
import '../../css/c/c3ad1xb5v.css';
import '../../css/v/vt8uwrxfb.css';
import '../../css/p/pwzpulblj.css';
import '../../css/a/ab8_6v4rn.css';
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
		"content": `<g class="dt0cm9dhy"><path class="kw1fg8b_e"/><path class="c3ad1xb5v"/><path class="vt8uwrxfb"/><path class="pwzpulblj"/><path class="ab8_6v4rn"/><path class="mj5s13rae"/><path class="vi7bywbwq"/><path class="tnspednvf"/><path class="ex7g_1qkw"/><path class="cxjf4bc6z"/></g>`,
		"fallback": "kineticons:galaxy-duotone",
	});
}

export default Component;
