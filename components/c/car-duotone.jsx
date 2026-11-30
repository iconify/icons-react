import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q93cdcbqs.css';
import '../../css/t/ty-eesixe.css';
import '../../css/a/aa258ussr.css';
import '../../css/i/i043-pphh.css';
import '../../css/k/kdybz_aht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q93cdcbqs"/><path class="ty-eesixe"/><path class="aa258ussr"/><path class="i043-pphh"/><path class="ty-eesixe"/><path class="kdybz_aht"/><path class="aa258ussr"/></g>`,
		"fallback": "kineticons:car-duotone",
	});
}

export default Component;
