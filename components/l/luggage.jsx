import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pog0yuliw.css';
import '../../css/r/re6vgk_kl.css';
import '../../css/d/d9pgbubbu.css';
import '../../css/r/rpnykebki.css';
import '../../css/l/lskufrbgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="pog0yuliw"/><path class="re6vgk_kl wm-shine"/><path class="d9pgbubbu wm-k"/><path class="rpnykebki wm-a"/><path class="lskufrbgk wm-deco"/></g>`,
		"fallback": "withicons-kawaii:luggage",
	});
}

export default Component;
