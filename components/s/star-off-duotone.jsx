import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lnwkajb4w.css';
import '../../css/y/y3z8ixbli.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/n/norwr7gif.css';
import '../../css/k/k_rgknldw.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lnwkajb4w"/><path class="y3z8ixbli"/><path class="s8-s61bjk"/><path class="norwr7gif"/><path class="k_rgknldw"/><path class="sxs-rfblv"/></g>`,
		"fallback": "kineticons:star-off-duotone",
	});
}

export default Component;
