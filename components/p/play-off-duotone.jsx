import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ecvezhb5j.css';
import '../../css/m/mfsda7bmn.css';
import '../../css/p/p97i8nb_n.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ecvezhb5j"/><path class="mfsda7bmn"/><path class="p97i8nb_n"/><path class="sxs-rfblv"/></g>`,
		"fallback": "kineticons:play-off-duotone",
	});
}

export default Component;
