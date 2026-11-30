import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/a/a7q6c4kdg.css';
import '../../css/z/z6lc7cbhb.css';
import '../../css/x/x4-601ztt.css';
import '../../css/v/vfgqgnuia.css';
import '../../css/i/ijrtv7bgq.css';
import '../../css/a/apiw5qbyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="a7q6c4kdg"/><path class="z6lc7cbhb"/><path class="x4-601ztt"/><path class="vfgqgnuia"/><path class="ijrtv7bgq"/><path class="apiw5qbyf"/></g>`,
		"fallback": "kineticons:database-arrow-down-duotone",
	});
}

export default Component;
