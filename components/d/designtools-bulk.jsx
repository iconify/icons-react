import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v824qxp5i.css';
import '../../css/t/tq90izbzj.css';
import '../../css/e/egahqr_ka.css';
import '../../css/v/vv5ea9h4c.css';
import '../../css/j/jeahjrbtv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v824qxp5i"/><path class="tq90izbzj"/><path class="egahqr_ka"/><path class="vv5ea9h4c"/><path class="jeahjrbtv"/></g>`,
		"fallback": "fmicon:designtools-bulk",
	});
}

export default Component;
