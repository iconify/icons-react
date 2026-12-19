import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/t/tfj13r-9a.css';
import '../../css/f/fu6clbexy.css';
import '../../css/y/y6nhsevee.css';
import '../../css/p/pog9w9_sc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="tfj13r-9a"/></g><path class="fu6clbexy"/><path class="y6nhsevee"/><path class="pog9w9_sc"/></g>`,
		"fallback": "fmicon:add-circle-duotone",
	});
}

export default Component;
