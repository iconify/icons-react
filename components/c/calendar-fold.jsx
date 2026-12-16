import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f2qe6g3yo.css';
import '../../css/d/dc0r5295c.css';
import '../../css/x/xm7p5tb5d.css';
import '../../css/e/e7cyd2b4l.css';
import '../../css/k/kggk0-bbt.css';
import '../../css/h/hoz8f6bdb.css';
import '../../css/k/kl5nm7blo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f2qe6g3yo wm-k"/><path class="dc0r5295c wm-k"/><path class="wm-k xm7p5tb5d"/><path class="e7cyd2b4l wm-k"/><path class="kggk0-bbt wm-shine"/><path class="hoz8f6bdb wm-k"/><path class="kl5nm7blo wm-a"/></g>`,
		"fallback": "withicons-anime:calendar-fold",
	});
}

export default Component;
