import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wd9p5i03h.css';
import '../../css/p/pkc5gebfe.css';
import '../../css/c/counwybii.css';
import '../../css/e/e_xalac2d.css';
import '../../css/x/xqyg9abyb.css';
import '../../css/s/sx7ks_bew.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/n/n7l95_b9w.css';
import '../../css/f/fg9nxhbhw.css';
import '../../css/r/rt7iyh-yh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wd9p5i03h"/><path class="pkc5gebfe"/><path class="counwybii"/><path class="e_xalac2d"/><path class="xqyg9abyb"/><path class="sx7ks_bew"/><path class="xhoh5ub6f"/><path class="n7l95_b9w"/><path class="fg9nxhbhw"/><path class="rt7iyh-yh"/></g>`,
		"fallback": "kineticons:ship-cargo-duotone",
	});
}

export default Component;
