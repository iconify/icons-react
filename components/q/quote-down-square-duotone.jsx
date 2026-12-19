import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/g/g4ocdje0b.css';
import '../../css/t/t1fyw0nvd.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/j/jdc141_bk.css';
import '../../css/z/z1vgvob9c.css';
import '../../css/e/eg3lh9b-q.css';
import '../../css/q/qhwgzk61c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="g4ocdje0b"/><path class="t1fyw0nvd"/></g><path class="g7faa2bnd"/><path class="jdc141_bk"/><path class="z1vgvob9c"/><path class="eg3lh9b-q"/><path class="qhwgzk61c"/></g>`,
		"fallback": "fmicon:quote-down-square-duotone",
	});
}

export default Component;
