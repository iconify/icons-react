import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iduq0eb5w.css';
import '../../css/l/lzu6zlyyw.css';
import '../../css/k/k46hcsbog.css';
import '../../css/k/ksyhmon-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="iduq0eb5w"/><path class="lzu6zlyyw wm-a"/><path class="k46hcsbog"/><path class="ksyhmon-m wm-a"/></g>`,
		"fallback": "withicons:fire-extinguisher-duo",
	});
}

export default Component;
