import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv70sbcdc.css';
import '../../css/l/lbe23mbht.css';
import '../../css/c/czkn-acbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sv70sbcdc"/><path class="lbe23mbht"/><path class="czkn-acbl"/>`,
		"fallback": "pikaicons:dumbbell-duo-solid",
	});
}

export default Component;
