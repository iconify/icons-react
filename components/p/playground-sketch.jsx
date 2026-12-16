import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/gl_6r--ne.css';
import '../../css/d/dn42g1big.css';
import '../../css/b/bitpf9b8g.css';
import '../../css/l/l1cqytbej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="gl_6r--ne wm-k"/><path class="dn42g1big wm-k"/><path class="bitpf9b8g wm-k"/><path class="l1cqytbej wm-k"/></g>`,
		"fallback": "withicons:playground-sketch",
	});
}

export default Component;
