import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gldh0u24r.css';
import '../../css/a/a3tfd01hq.css';
import '../../css/z/z4xsppcjo.css';
import '../../css/a/aog1fgfmz.css';
import '../../css/w/wyztdkbdd.css';
import '../../css/o/olqfi0lsb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gldh0u24r"/><path class="a3tfd01hq"/><path class="z4xsppcjo"/></g><path class="aog1fgfmz"/><path class="wyztdkbdd"/><path class="olqfi0lsb"/></g>`,
		"fallback": "fmicon:security-user-duotone",
	});
}

export default Component;
