import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/v/v7xhetbtz.css';
import '../../css/s/sdaucgb_l.css';
import '../../css/g/gcf1-dbpi.css';
import '../../css/n/n6p1puetj.css';
import '../../css/b/b99wgkb_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="v7xhetbtz wm-deco"/><path class="sdaucgb_l wm-deco"/><path class="gcf1-dbpi wm-k"/><path class="n6p1puetj wm-a"/><path class="b99wgkb_a wm-k"/></g>`,
		"fallback": "withicons:sim-card-blueprint",
	});
}

export default Component;
