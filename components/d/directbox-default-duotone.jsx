import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v0wj94bqg.css';
import '../../css/i/i78wmouay.css';
import '../../css/m/md-d6g0jo.css';
import '../../css/i/ioykszb5w.css';
import '../../css/l/lp225orjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v0wj94bqg"/><path class="i78wmouay"/><path class="md-d6g0jo"/></g><path class="ioykszb5w"/><path class="lp225orjk"/></g>`,
		"fallback": "fmicon:directbox-default-duotone",
	});
}

export default Component;
