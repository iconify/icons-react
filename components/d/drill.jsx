import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k4r3o-icq.css';
import '../../css/l/lv6kq7b9t.css';
import '../../css/l/lqdl1hbsc.css';
import '../../css/u/ulkydhs1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k4r3o-icq"/><path class="lv6kq7b9t"/><path class="lqdl1hbsc"/><path class="ulkydhs1k"/></g>`,
		"fallback": "kubai-line:drill",
	});
}

export default Component;
