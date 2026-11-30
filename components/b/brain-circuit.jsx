import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y813zjbhr.css';
import '../../css/z/zt4fw1bhu.css';
import '../../css/x/xhrcnvb4z.css';
import '../../css/s/sh5wtbcrq.css';
import '../../css/i/ir3el9bai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y813zjbhr"/><path class="zt4fw1bhu"/><path class="xhrcnvb4z"/><path class="sh5wtbcrq"/><path class="ir3el9bai"/></g>`,
		"fallback": "tabler:brain-circuit",
	});
}

export default Component;
