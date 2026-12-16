import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h4x00kfyy.css';
import '../../css/k/kxx5kob7m.css';
import '../../css/l/l9lv5_bcf.css';
import '../../css/t/tex0h9kvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h4x00kfyy"/><path class="kxx5kob7m wm-a"/><path class="l9lv5_bcf"/><path class="tex0h9kvq wm-a"/></g>`,
		"fallback": "withicons:scan-qr-code-duo",
	});
}

export default Component;
