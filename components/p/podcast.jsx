import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t9-ksmb6a.css';
import '../../css/n/nqqo91bgk.css';
import '../../css/s/s820dv_hr.css';
import '../../css/j/jp880vppy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="t9-ksmb6a"/><path class="nqqo91bgk"/><path class="s820dv_hr"/><path class="jp880vppy"/></g>`,
		"fallback": "kubai-line:podcast",
	});
}

export default Component;
