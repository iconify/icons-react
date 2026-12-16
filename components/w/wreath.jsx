import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q_l53347i.css';
import '../../css/g/geycy00vi.css';
import '../../css/g/gu8rvobpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q_l53347i wm-k"/><path class="geycy00vi wm-a"/><path class="gu8rvobpd wm-a"/>`,
		"fallback": "withicons-bauhaus:wreath",
	});
}

export default Component;
