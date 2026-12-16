import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kc2thfv1a.css';
import '../../css/p/p39lz-b4f.css';
import '../../css/t/tq9jqde3i.css';
import '../../css/s/s4fz-jb8j.css';
import '../../css/x/xm7c2vdzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kc2thfv1a"/><path class="p39lz-b4f"/><path class="tq9jqde3i wm-shine"/><path class="s4fz-jb8j wm-a"/><path class="wm-a xm7c2vdzw"/></g>`,
		"fallback": "withicons:mandarin-orange-duo",
	});
}

export default Component;
