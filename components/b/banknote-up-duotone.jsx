import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s9febibtw.css';
import '../../css/w/wzbtc512b.css';
import '../../css/s/s_oksbbea.css';
import '../../css/y/y6e3kecwn.css';
import '../../css/u/uilgr-blv.css';
import '../../css/q/qfybojpch.css';
import '../../css/u/uo_t3hg_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s9febibtw"/><path class="wzbtc512b"/><path class="s_oksbbea"/><path class="y6e3kecwn"/><path class="uilgr-blv"/><path class="qfybojpch"/><path class="uo_t3hg_y"/><path class="wzbtc512b"/></g>`,
		"fallback": "kineticons:banknote-up-duotone",
	});
}

export default Component;
