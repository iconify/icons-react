import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/b/bjivvzbhc.css';
import '../../css/i/iq4pe_bcf.css';
import '../../css/q/q9f40nbyc.css';
import '../../css/t/twodj633z.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="bjivvzbhc"/><path class="iq4pe_bcf"/></g><path class="q9f40nbyc"/><path class="twodj633z"/><path class="g7faa2bnd"/></g>`,
		"fallback": "fmicon:link-square-duotone",
	});
}

export default Component;
