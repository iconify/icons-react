import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/veojbacef.css';
import '../../css/i/iyj_k-bwo.css';
import '../../css/m/mm9ogz13k.css';
import '../../css/p/p3g_bpgii.css';
import '../../css/z/zjyeu0bzf.css';
import '../../css/s/sfnyx4wnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="veojbacef"/><path class="iyj_k-bwo"/><path class="mm9ogz13k"/><path class="p3g_bpgii"/><path class="zjyeu0bzf"/><path class="sfnyx4wnk"/><path class="veojbacef"/></g>`,
		"fallback": "kineticons:medical-kit-duotone",
	});
}

export default Component;
