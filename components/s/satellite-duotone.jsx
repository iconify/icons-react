import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tr9p-f2rd.css';
import '../../css/v/vz43rbc3j.css';
import '../../css/x/x28znfqmd.css';
import '../../css/s/sm55b-b9l.css';
import '../../css/k/k59xp_b2h.css';
import '../../css/v/vn17sbcdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tr9p-f2rd"/><path class="vz43rbc3j"/><path class="x28znfqmd"/><path class="sm55b-b9l"/><path class="k59xp_b2h"/><path class="vn17sbcdc"/><path class="vz43rbc3j"/></g>`,
		"fallback": "kineticons:satellite-duotone",
	});
}

export default Component;
