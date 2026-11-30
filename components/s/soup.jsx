import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mu_xp5b_v.css';
import '../../css/f/fweyk7bhz.css';
import '../../css/o/ooper9woq.css';
import '../../css/j/joswmyb-f.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mu_xp5b_v"/><path class="fweyk7bhz"/><path class="ooper9woq"/><path class="joswmyb-f"/></g>`,
		"fallback": "kubai-duotone:soup",
	});
}

export default Component;
