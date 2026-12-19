import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/u/uqtzjglvq.css';
import '../../css/i/ismtj-pdy.css';
import '../../css/p/pr6tydnem.css';
import '../../css/e/e-ycsdbhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="uqtzjglvq"/></g><path class="ismtj-pdy"/><path class="pr6tydnem"/><path class="e-ycsdbhc"/></g>`,
		"fallback": "fmicon:aave-aave-duotone",
	});
}

export default Component;
