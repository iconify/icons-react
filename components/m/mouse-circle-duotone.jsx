import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hagf1_bsa.css';
import '../../css/w/w829if8bc.css';
import '../../css/b/brwwuu42t.css';
import '../../css/x/x-6du028k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hagf1_bsa"/><path class="w829if8bc"/></g><path class="brwwuu42t"/><path class="x-6du028k"/></g>`,
		"fallback": "fmicon:mouse-circle-duotone",
	});
}

export default Component;
