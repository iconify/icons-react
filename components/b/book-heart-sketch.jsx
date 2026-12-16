import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/ckwgx03lv.css';
import '../../css/d/dn2om_bmr.css';
import '../../css/v/vcccjbbkf.css';
import '../../css/g/g1nd8zbcw.css';
import '../../css/g/g7a7subew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ckwgx03lv"/><path class="dn2om_bmr wm-k"/><path class="vcccjbbkf wm-a"/><path class="g1nd8zbcw wm-k"/><path class="g7a7subew wm-a"/></g>`,
		"fallback": "withicons:book-heart-sketch",
	});
}

export default Component;
