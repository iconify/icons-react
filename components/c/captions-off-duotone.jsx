import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pjdh3wbyi.css';
import '../../css/k/kww_lc_np.css';
import '../../css/i/i_djkm-5v.css';
import '../../css/f/fhrk1ctyk.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/e/ewxc27lvw.css';
import '../../css/t/t8iwkjrny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pjdh3wbyi"/><path class="kww_lc_np"/><path class="i_djkm-5v"/><path class="fhrk1ctyk"/><path class="sxs-rfblv"/><path class="ewxc27lvw"/><path class="t8iwkjrny"/></g>`,
		"fallback": "kineticons:captions-off-duotone",
	});
}

export default Component;
