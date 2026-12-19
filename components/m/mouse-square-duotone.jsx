import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f-41ajcrp.css';
import '../../css/e/e9ybjfy5y.css';
import '../../css/q/qte-ywo8c.css';
import '../../css/b/brwwuu42t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f-41ajcrp"/><path class="e9ybjfy5y"/></g><path class="qte-ywo8c"/><path class="brwwuu42t"/></g>`,
		"fallback": "fmicon:mouse-square-duotone",
	});
}

export default Component;
