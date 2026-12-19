import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qtv7enver.css';
import '../../css/h/hl0i25bqi.css';
import '../../css/r/rh9cileug.css';
import '../../css/s/s01n04uax.css';
import '../../css/a/atnud1bux.css';
import '../../css/q/qww3y8bwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qtv7enver"/><path class="hl0i25bqi"/><path class="rh9cileug"/></g><path class="s01n04uax"/><path class="atnud1bux"/><path class="qww3y8bwz"/></g>`,
		"fallback": "fmicon:call-add-duotone",
	});
}

export default Component;
