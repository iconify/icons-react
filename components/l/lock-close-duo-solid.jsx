import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o_k_k1hsl.css';
import '../../css/w/wb2c66bvy.css';
import '../../css/o/owq2qzb4r.css';
import '../../css/r/r--_nkbjg.css';
import '../../css/l/l0_l3zgig.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o_k_k1hsl"/><path clip-rule="evenodd" class="wb2c66bvy"/><path class="owq2qzb4r"/><path class="r--_nkbjg"/><path class="l0_l3zgig"/>`,
		"fallback": "pikaicons:lock-close-duo-solid",
	});
}

export default Component;
