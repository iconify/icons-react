import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rzqla_eaq.css';
import '../../css/k/k6c3mtgma.css';
import '../../css/r/rory1hvdg.css';
import '../../css/r/r21p249hs.css';
import '../../css/j/jwv7csbug.css';
import '../../css/n/ng9go3bqb.css';
import '../../css/u/u823j68pp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rzqla_eaq"/><path class="k6c3mtgma"/><path class="rory1hvdg"/><path class="r21p249hs"/><path class="jwv7csbug"/><path class="rzqla_eaq"/><path class="ng9go3bqb"/><path class="u823j68pp"/></g>`,
		"fallback": "kineticons:taxi-duotone",
	});
}

export default Component;
