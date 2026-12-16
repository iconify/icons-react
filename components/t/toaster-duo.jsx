import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ylnqo95tu.css';
import '../../css/u/uyr0swb6p.css';
import '../../css/r/r1ci51bse.css';
import '../../css/l/l9osf7bkp.css';
import '../../css/b/berq50b4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ylnqo95tu"/><path class="uyr0swb6p wm-a"/><path class="r1ci51bse wm-s"/><path class="l9osf7bkp"/><path class="berq50b4u wm-a"/></g>`,
		"fallback": "withicons:toaster-duo",
	});
}

export default Component;
