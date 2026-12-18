import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wm_fse1jw.css';
import '../../css/h/hrwo_i_2e.css';
import '../../css/w/wkweol4ps.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wm_fse1jw"/><path class="hrwo_i_2e"/><path class="wkweol4ps"/></g>`,
		"fallback": "kubai-line:badge-alert",
	});
}

export default Component;
