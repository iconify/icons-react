import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r-i1vk2em.css';
import '../../css/m/m7zopqb6t.css';
import '../../css/e/eft2g9bmd.css';
import '../../css/i/i73txabqs.css';
import '../../css/z/zf9cl_02o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r-i1vk2em wm-deco"/><path class="m7zopqb6t wm-k"/><path class="eft2g9bmd wm-k"/><path class="i73txabqs wm-k"/><path class="wm-k zf9cl_02o"/>`,
		"fallback": "withicons-bauhaus:signal-zero",
	});
}

export default Component;
