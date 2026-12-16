import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/r/reiuk6b0f.css';
import '../../css/b/b1is5qkzo.css';
import '../../css/v/v2fhbkb8t.css';
import '../../css/n/nqfv9cc8h.css';
import '../../css/i/ib_il_zvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="reiuk6b0f"/><path class="b1is5qkzo wm-shine"/><path class="v2fhbkb8t wm-k"/><path class="nqfv9cc8h wm-a"/><path class="ib_il_zvf wm-deco"/></g>`,
		"fallback": "withicons-kawaii:sprout",
	});
}

export default Component;
