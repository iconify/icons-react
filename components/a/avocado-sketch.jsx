import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fiiq68bxv.css';
import '../../css/g/g60gdp_6x.css';
import '../../css/r/rlys4bbiu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="fiiq68bxv"/><path class="g60gdp_6x wm-k"/><path class="rlys4bbiu wm-a"/></g>`,
		"fallback": "withicons:avocado-sketch",
	});
}

export default Component;
