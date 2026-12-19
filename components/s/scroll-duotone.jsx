import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/x/xwnuys1jd.css';
import '../../css/a/akzg953vf.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/v/v6lrmjbxq.css';
import '../../css/y/yzodqnbfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="xwnuys1jd"/><path class="akzg953vf"/></g><path class="g7faa2bnd"/><path class="v6lrmjbxq"/><path class="yzodqnbfx"/></g>`,
		"fallback": "fmicon:scroll-duotone",
	});
}

export default Component;
