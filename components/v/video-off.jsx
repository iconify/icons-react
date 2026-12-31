import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/b2j05hb1n.css';
import '../../css/e/e0sa1wrke.css';
import '../../css/k/kfkdblbhw.css';
import '../../css/p/pnxc1eb0x.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGlZtdddcO" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="b2j05hb1n"/></mask></defs><g mask="url(#SVGlZtdddcO)"><path class="e0sa1wrke"/></g><g mask="url(#SVGlZtdddcO)"><path class="kfkdblbhw"/></g><path class="pnxc1eb0x"/></g>`,
		"fallback": "kubai-duotone:video-off",
	});
}

export default Component;
