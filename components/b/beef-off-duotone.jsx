import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pymjnbjfy.css';
import '../../css/d/d7_zg5lyr.css';
import '../../css/v/ve-nttbcz.css';
import '../../css/j/js2txnbia.css';
import '../../css/r/r2c0cymud.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/d/dhnq8h3ot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pymjnbjfy"/><path class="d7_zg5lyr"/><path class="ve-nttbcz"/><path class="js2txnbia"/><path class="r2c0cymud"/><path class="sxs-rfblv"/><path class="dhnq8h3ot"/></g>`,
		"fallback": "kineticons:beef-off-duotone",
	});
}

export default Component;
