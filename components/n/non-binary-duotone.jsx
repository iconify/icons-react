import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/a/azj37obeu.css';
import '../../css/b/bq399ntue.css';
import '../../css/l/l_xf1jbjc.css';
import '../../css/y/yc1n9ns-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="azj37obeu"/><path class="bq399ntue"/><path class="l_xf1jbjc"/><path class="yc1n9ns-t"/></g>`,
		"fallback": "kineticons:non-binary-duotone",
	});
}

export default Component;
