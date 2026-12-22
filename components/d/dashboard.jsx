import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xnl6x4u8h.css';
import '../../css/q/qq160xb7o.css';
import '../../css/i/iw6t4g76m.css';
import '../../css/w/wbkkpkbfi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><rect class="xnl6x4u8h"/><rect class="qq160xb7o"/><rect class="iw6t4g76m"/><rect class="wbkkpkbfi"/></g>`,
		"fallback": "struq:dashboard",
	});
}

export default Component;
