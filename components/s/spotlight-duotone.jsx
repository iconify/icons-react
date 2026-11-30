import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g-dnvxbva.css';
import '../../css/a/ayhuysrgp.css';
import '../../css/u/uoy_gqbem.css';
import '../../css/t/tw10oyxsm.css';
import '../../css/j/j--17rbfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g-dnvxbva"/><path class="ayhuysrgp"/><path class="uoy_gqbem"/><path class="tw10oyxsm"/><path class="g-dnvxbva"/><path class="j--17rbfs"/></g>`,
		"fallback": "kineticons:spotlight-duotone",
	});
}

export default Component;
