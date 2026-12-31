import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/g/g_iyx94qa.css';
import '../../css/s/sjeow_gmm.css';
import '../../css/e/euk3s4joo.css';
import '../../css/t/t4sfnkbib.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="g_iyx94qa"/><path class="sjeow_gmm"/><path class="euk3s4joo"/><path class="t4sfnkbib"/></g>`,
		"fallback": "circle-flags:pacific-community",
	});
}

export default Component;
