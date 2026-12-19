import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/e/ezdg7x_9o.css';
import '../../css/b/bh1v72iad.css';
import '../../css/n/nxhbdtb9k.css';
import '../../css/g/gvw-nkbem.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="ezdg7x_9o"/></g><path class="bh1v72iad"/><path class="nxhbdtb9k"/><path class="gvw-nkbem"/></g>`,
		"fallback": "fmicon:enjin-coin-enj-duotone",
	});
}

export default Component;
