import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c_btpcqml.css';
import '../../css/t/tp9m2bbhk.css';
import '../../css/c/cpeig5bry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="c_btpcqml"/><path class="tp9m2bbhk wm-k"/><path class="cpeig5bry wm-a"/></g>`,
		"fallback": "withicons:whistle-sketch",
	});
}

export default Component;
