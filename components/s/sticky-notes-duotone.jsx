import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pa7yzpbyc.css';
import '../../css/k/k9y2x1tpm.css';
import '../../css/x/xzjj-9b2n.css';
import '../../css/s/srwmimt6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pa7yzpbyc"/><path class="pa7yzpbyc"/><path class="k9y2x1tpm"/><path class="xzjj-9b2n"/><path class="srwmimt6b"/></g>`,
		"fallback": "kineticons:sticky-notes-duotone",
	});
}

export default Component;
