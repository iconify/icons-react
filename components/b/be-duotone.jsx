import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/ahtgfpzda.css';
import '../../css/l/lb8y1vuyf.css';
import '../../css/q/qvornybxt.css';
import '../../css/n/ndozglbiq.css';
import '../../css/l/l4lfy9z6y.css';
import '../../css/x/xntocmt8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ahtgfpzda"/><path class="lb8y1vuyf"/><path class="qvornybxt"/></g><path class="ndozglbiq"/><path class="l4lfy9z6y"/><path class="xntocmt8z"/></g>`,
		"fallback": "fmicon:be-duotone",
	});
}

export default Component;
