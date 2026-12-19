import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mvv_gchap.css';
import '../../css/h/hnggdwb2f.css';
import '../../css/v/v5_-bdbfj.css';
import '../../css/h/ha0374ajg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mvv_gchap"/><path class="hnggdwb2f"/></g><path class="v5_-bdbfj"/><path class="ha0374ajg"/></g>`,
		"fallback": "fmicon:eye-duotone",
	});
}

export default Component;
