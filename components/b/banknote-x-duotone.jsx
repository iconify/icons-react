import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ye7ni_brv.css';
import '../../css/w/wzbtc512b.css';
import '../../css/y/y3zi9tbzv.css';
import '../../css/p/pxjwqg17d.css';
import '../../css/y/y6e3kecwn.css';
import '../../css/p/p2hdbu2-v.css';
import '../../css/u/uo_t3hg_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ye7ni_brv"/><path class="wzbtc512b"/><path class="y3zi9tbzv"/><path class="pxjwqg17d"/><path class="y6e3kecwn"/><path class="p2hdbu2-v"/><path class="uo_t3hg_y"/><path class="wzbtc512b"/></g>`,
		"fallback": "kineticons:banknote-x-duotone",
	});
}

export default Component;
