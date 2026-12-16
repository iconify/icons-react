import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/ichxfjb4s.css';
import '../../css/f/fkzkn5enw.css';
import '../../css/g/gdlfc0bxp.css';
import '../../css/v/vkgv7kb0x.css';
import '../../css/u/ugzrm7bka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ichxfjb4s"/><path class="fkzkn5enw wm-shine"/><path class="gdlfc0bxp wm-k"/><path class="vkgv7kb0x wm-a"/><path class="ugzrm7bka wm-deco"/></g>`,
		"fallback": "withicons-kawaii:golf",
	});
}

export default Component;
