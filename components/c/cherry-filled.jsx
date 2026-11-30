import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cec447bvg.css';
import '../../css/b/b01cajcnv.css';
import '../../css/v/vkdhu_spe.css';
import '../../css/f/f-vj9j0rp.css';
import '../../css/l/l3-mv_b7y.css';
import '../../css/r/rqtyv2bar.css';
import '../../css/q/q22zsxedi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cec447bvg"/><path class="b01cajcnv"/><path class="vkdhu_spe"/><path class="f-vj9j0rp"/><path class="l3-mv_b7y"/><path class="rqtyv2bar"/><path class="q22zsxedi"/></g>`,
		"fallback": "kineticons:cherry-filled",
	});
}

export default Component;
