import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xruan_b7w.css';
import '../../css/h/h_yp96b9h.css';
import '../../css/m/my9v_2bjn.css';
import '../../css/f/fi8amb8qw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xruan_b7w"/><path class="h_yp96b9h"/><path class="my9v_2bjn"/><path class="fi8amb8qw"/></g>`,
		"fallback": "kubai-line:flask",
	});
}

export default Component;
