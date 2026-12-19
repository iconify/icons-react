import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v3p8sabck.css';
import '../../css/x/x44osfb1f.css';
import '../../css/a/a9q9htbxe.css';
import '../../css/o/o_w5q6mpo.css';
import '../../css/f/f6f5vhbsn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v3p8sabck"/><path class="x44osfb1f"/></g><path class="a9q9htbxe"/><path class="o_w5q6mpo"/><path class="f6f5vhbsn"/></g>`,
		"fallback": "fmicon:text-duotone",
	});
}

export default Component;
