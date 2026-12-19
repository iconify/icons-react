import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/o/ov1h5h-ui.css';
import '../../css/b/b84i6sbup.css';
import '../../css/b/b72u3it7t.css';
import '../../css/m/mn2fi2bkj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="ov1h5h-ui"/></g><path class="b84i6sbup"/><path class="b72u3it7t"/><path class="mn2fi2bkj"/></g>`,
		"fallback": "fmicon:arrow-up-3-duotone",
	});
}

export default Component;
