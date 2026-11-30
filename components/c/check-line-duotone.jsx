import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mukg8_p_f.css';
import '../../css/a/altigucky.css';
import '../../css/z/zw7neqrrr.css';
import '../../css/j/jnea9viis.css';
import '../../css/s/smhoswbwd.css';
import '../../css/o/o_9bg2b9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mukg8_p_f"/><path class="altigucky"/><path class="zw7neqrrr"/><path class="jnea9viis"/><path class="smhoswbwd"/><path class="o_9bg2b9u"/></g>`,
		"fallback": "kineticons:check-line-duotone",
	});
}

export default Component;
