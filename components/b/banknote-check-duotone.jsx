import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qt2ss8b_e.css';
import '../../css/w/wzbtc512b.css';
import '../../css/k/kl133pnlo.css';
import '../../css/q/ql9w4rbqj.css';
import '../../css/y/y6e3kecwn.css';
import '../../css/u/uo_t3hg_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qt2ss8b_e"/><path class="wzbtc512b"/><path class="kl133pnlo"/><path class="ql9w4rbqj"/><path class="y6e3kecwn"/><path class="uo_t3hg_y"/><path class="wzbtc512b"/></g>`,
		"fallback": "kineticons:banknote-check-duotone",
	});
}

export default Component;
