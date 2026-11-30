import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b_or-ebxh.css';
import '../../css/w/we8v9sbnz.css';
import '../../css/k/kxqnbw64i.css';
import '../../css/l/lmm_mccub.css';
import '../../css/b/b_c8ydbud.css';
import '../../css/n/nuq21ebcp.css';
import '../../css/z/zqp02fb8p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b_or-ebxh"/><path class="we8v9sbnz"/><path class="kxqnbw64i"/><path class="lmm_mccub"/><path class="b_c8ydbud"/><path class="we8v9sbnz"/><path class="nuq21ebcp"/><path class="zqp02fb8p"/></g>`,
		"fallback": "kineticons:projector-duotone",
	});
}

export default Component;
