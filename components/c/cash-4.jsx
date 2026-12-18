import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/w/wp6siabyh.css';
import '../../css/f/fvqf2nb9q.css';
import '../../css/d/d2_eoebss.css';
import '../../css/r/rx91x-bbl.css';
import '../../css/t/t18k_vhfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a_3o88bxn"/><path class="wp6siabyh"/><path class="fvqf2nb9q"/><path class="d2_eoebss"/><path class="rx91x-bbl"/><path class="t18k_vhfy"/></g>`,
		"fallback": "biskit:cash-4",
	});
}

export default Component;
