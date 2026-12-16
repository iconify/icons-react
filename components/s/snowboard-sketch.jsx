import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/szh-tkrtn.css';
import '../../css/s/so5j3romr.css';
import '../../css/a/atb7ajbxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="szh-tkrtn"/><path class="so5j3romr wm-k"/><path class="atb7ajbxt wm-a"/></g>`,
		"fallback": "withicons:snowboard-sketch",
	});
}

export default Component;
