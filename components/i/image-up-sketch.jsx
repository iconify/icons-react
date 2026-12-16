import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bf0dfpb9s.css';
import '../../css/v/vvu5cw4sp.css';
import '../../css/f/f11dn1btk.css';
import '../../css/f/f8oaswzob.css';
import '../../css/f/f3mz84bws.css';
import '../../css/k/k1lau7bzz.css';
import '../../css/q/qwqp41npz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="bf0dfpb9s"/><path class="vvu5cw4sp wm-k"/><path class="f11dn1btk wm-a"/><path class="f8oaswzob wm-s"/><path class="f3mz84bws wm-k"/><path class="k1lau7bzz wm-a"/><path class="qwqp41npz wm-s"/></g>`,
		"fallback": "withicons:image-up-sketch",
	});
}

export default Component;
