import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/v-p6_sbhk.css';
import '../../css/j/jwsae5bjh.css';
import '../../css/b/bq4hfqbvh.css';
import '../../css/j/jjejchbem.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="v-p6_sbhk wm-k"/><path class="jwsae5bjh wm-a"/><path class="bq4hfqbvh wm-k"/><path class="jjejchbem wm-a"/></g>`,
		"fallback": "withicons:lamp-ceiling-sketch",
	});
}

export default Component;
