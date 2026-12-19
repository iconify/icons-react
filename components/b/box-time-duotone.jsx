import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/cc0o80cye.css';
import '../../css/e/em1ysfbvt.css';
import '../../css/a/agcrfgbvg.css';
import '../../css/g/gfn6nnmqt.css';
import '../../css/i/ityo8lbdk.css';
import '../../css/p/p7fz4lbuz.css';
import '../../css/j/jhfinibuy.css';
import '../../css/b/bgaqlwp9z.css';
import '../../css/h/hwxqzibrz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="cc0o80cye"/><path class="em1ysfbvt"/><path class="agcrfgbvg"/><path class="gfn6nnmqt"/></g><path class="ityo8lbdk"/><path class="p7fz4lbuz"/><path class="jhfinibuy"/><path class="bgaqlwp9z"/><path class="hwxqzibrz"/></g>`,
		"fallback": "fmicon:box-time-duotone",
	});
}

export default Component;
