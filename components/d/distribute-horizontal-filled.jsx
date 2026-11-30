import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/izpfmh1uv.css';
import '../../css/r/r5xshmk3d.css';
import '../../css/w/w79q6q1tl.css';
import '../../css/b/baji9pdkw.css';
import '../../css/c/c8aby6pqf.css';
import '../../css/t/ttkfui4hz.css';
import '../../css/o/omdsg5a5r.css';
import '../../css/m/m8cjpmb_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="izpfmh1uv"/><path class="r5xshmk3d"/><path class="w79q6q1tl"/><path class="baji9pdkw"/><path class="c8aby6pqf"/><path class="ttkfui4hz"/><path class="omdsg5a5r"/><path class="m8cjpmb_a"/></g>`,
		"fallback": "kineticons:distribute-horizontal-filled",
	});
}

export default Component;
