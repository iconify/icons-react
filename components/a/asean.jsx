import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/g/g_iyx94qa.css';
import '../../css/b/btbpte83v.css';
import '../../css/n/nnsyp-ecm.css';
import '../../css/b/b3q9msbdn.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="g_iyx94qa"/><circle class="btbpte83v"/><circle class="nnsyp-ecm"/><path class="b3q9msbdn"/></g>`,
		"fallback": "circle-flags:asean",
	});
}

export default Component;
