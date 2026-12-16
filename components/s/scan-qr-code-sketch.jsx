import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/a2_8v8ezx.css';
import '../../css/c/ciaqfachk.css';
import '../../css/l/l-yjot51s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="a2_8v8ezx wm-k"/><path class="ciaqfachk wm-k"/><path class="l-yjot51s wm-a"/></g>`,
		"fallback": "withicons:scan-qr-code-sketch",
	});
}

export default Component;
