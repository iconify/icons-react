import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/eiwfracmy.css';
import '../../css/k/kll4e6bwj.css';
import '../../css/p/pn9kr2bbf.css';
import '../../css/i/i9dzb0bhj.css';
import '../../css/a/af7krjb1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="eiwfracmy wm-shadow"/><path class="kll4e6bwj"/><path class="pn9kr2bbf"/><path class="i9dzb0bhj"/><path class="af7krjb1l"/></g>`,
		"fallback": "withicons-retro:hand-sanitizer",
	});
}

export default Component;
