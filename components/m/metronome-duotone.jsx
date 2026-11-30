import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dpx4d2bdm.css';
import '../../css/j/jg2ickbwv.css';
import '../../css/v/v__t8qb8f.css';
import '../../css/j/jsfehbcnp.css';
import '../../css/c/c5qq8abpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dpx4d2bdm"/><path class="jg2ickbwv"/><path class="v__t8qb8f"/><path class="jsfehbcnp"/><path class="c5qq8abpg"/><path class="jg2ickbwv"/></g>`,
		"fallback": "kineticons:metronome-duotone",
	});
}

export default Component;
