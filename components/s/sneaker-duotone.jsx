import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/ln5w5-b_c.css';
import '../../css/c/ccri6bbyo.css';
import '../../css/z/z6pbyqbts.css';
import '../../css/n/nhf06fbqe.css';
import '../../css/p/pdkc8dtfu.css';
import '../../css/n/nivfh3fdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ln5w5-b_c"/><path class="ccri6bbyo"/><path class="z6pbyqbts"/><path class="nhf06fbqe"/><path class="pdkc8dtfu"/><path class="nivfh3fdg"/></g>`,
		"fallback": "kineticons:sneaker-duotone",
	});
}

export default Component;
