import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/t/tfj13r-9a.css';
import '../../css/y/y6nhsevee.css';
import '../../css/p/pog9w9_sc.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="tfj13r-9a"/></g><path class="y6nhsevee"/><path class="pog9w9_sc"/><path class="g7faa2bnd"/></g>`,
		"fallback": "fmicon:add-square-duotone",
	});
}

export default Component;
