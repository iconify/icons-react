import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5h-i-bae.css';
import '../../css/m/m6nobvxiu.css';
import '../../css/t/tbyg-fb7o.css';
import '../../css/z/zpntpcbkb.css';
import '../../css/u/u7l_q6bhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="v5h-i-bae wm-k"/><path class="m6nobvxiu wm-shine"/><path class="tbyg-fb7o wm-shine"/><path class="wm-shine zpntpcbkb"/><path class="u7l_q6bhh wm-shine"/></g>`,
		"fallback": "withicons-lunar:file-box",
	});
}

export default Component;
