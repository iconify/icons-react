import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/tx25_0bfo.css';
import '../../css/l/llno-_b1f.css';
import '../../css/a/aqlnp6kvb.css';
import '../../css/m/mwcb5wb9h.css';
import '../../css/w/w_-k9nbyc.css';
import '../../css/s/saxk-lbfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="tx25_0bfo wm-deco"/><path class="llno-_b1f wm-deco"/><path class="aqlnp6kvb wm-deco"/><path class="mwcb5wb9h wm-k"/><path class="w_-k9nbyc wm-a"/><path class="saxk-lbfy wm-k"/></g>`,
		"fallback": "withicons:bluetooth-connected-blueprint",
	});
}

export default Component;
