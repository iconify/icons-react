import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/km6f_oboj.css';
import '../../css/p/p27uyyb3d.css';
import '../../css/a/a0_c8-bgf.css';
import '../../css/n/n8zmaf_6r.css';
import '../../css/z/zvh8fzbje.css';
import '../../css/b/bhyl9j41n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="km6f_oboj"/><path class="p27uyyb3d"/></g><path class="a0_c8-bgf"/><path class="n8zmaf_6r"/><path class="zvh8fzbje"/><path class="bhyl9j41n"/></g>`,
		"fallback": "fmicon:note-square-duotone",
	});
}

export default Component;
