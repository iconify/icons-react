import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f0n0spbiv.css';
import '../../css/s/syt-cogrr.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/o/ohnxhybhx.css';
import '../../css/a/aprjbblaz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f0n0spbiv"/><path class="syt-cogrr"/><path class="boz1ay-3b"/><path class="ohnxhybhx"/><path class="aprjbblaz"/></g>`,
		"fallback": "kineticons:file-plus-corner-duotone",
	});
}

export default Component;
