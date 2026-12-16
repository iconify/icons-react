import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zsj7a9gzq.css';
import '../../css/l/lezyjxbdg.css';
import '../../css/o/omsgn3mjp.css';
import '../../css/e/eci0ikb-s.css';
import '../../css/e/e-gsjcw2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="zsj7a9gzq"/><path class="lezyjxbdg wm-shine"/><path class="omsgn3mjp wm-k"/><path class="eci0ikb-s wm-a"/><path class="e-gsjcw2p wm-deco"/></g>`,
		"fallback": "withicons-kawaii:ship",
	});
}

export default Component;
