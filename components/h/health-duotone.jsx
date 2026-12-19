import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jxnjijbbs.css';
import '../../css/w/wuhgv8bir.css';
import '../../css/r/r7nza1b3q.css';
import '../../css/x/xc5ez1eoe.css';
import '../../css/x/xf7hyhbft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jxnjijbbs"/><path class="wuhgv8bir"/><path class="r7nza1b3q"/></g><path class="xc5ez1eoe"/><path class="xf7hyhbft"/></g>`,
		"fallback": "fmicon:health-duotone",
	});
}

export default Component;
