import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/z5i848uhb.css';
import '../../css/g/g8n56fbkg.css';
import '../../css/s/s79xt_bhl.css';
import '../../css/e/e5tfbdb2q.css';
import '../../css/q/q9fghj4gx.css';
import '../../css/n/n3g066b5c.css';
import '../../css/g/gsb6-nbph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="z5i848uhb"/><path class="g8n56fbkg"/><path class="s79xt_bhl"/><path class="e5tfbdb2q"/><path class="q9fghj4gx"/><path class="n3g066b5c"/><path class="gsb6-nbph"/></g>`,
		"fallback": "matita:stairs",
	});
}

export default Component;
