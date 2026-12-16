import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bw8_xpc7p.css';
import '../../css/p/p8tkaybwt.css';
import '../../css/n/nbuo5cc7h.css';
import '../../css/l/l9osf7bkp.css';
import '../../css/b/berq50b4u.css';
import '../../css/r/r1ci51bse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="bw8_xpc7p wm-k"/><path class="p8tkaybwt wm-a"/><path class="nbuo5cc7h wm-shadow"/><path class="l9osf7bkp wm-k"/><path class="berq50b4u wm-a"/><path class="r1ci51bse wm-s"/></g>`,
		"fallback": "withicons:toaster-engrave",
	});
}

export default Component;
