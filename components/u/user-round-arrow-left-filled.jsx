import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q417gobhw.css';
import '../../css/o/ogze2h14d.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/o/owuy0q28o.css';
import '../../css/y/y_dc_3sgb.css';
import '../../css/f/fpfpu8bue.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q417gobhw"/><path class="ogze2h14d"/><path class="jftc9fpkx"/><path class="owuy0q28o"/><path class="y_dc_3sgb"/><path class="fpfpu8bue"/></g>`,
		"fallback": "kineticons:user-round-arrow-left-filled",
	});
}

export default Component;
