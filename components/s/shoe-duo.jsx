import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/big0zwj_w.css';
import '../../css/y/yrllf1bki.css';
import '../../css/p/pt3g7kddl.css';
import '../../css/l/lulvdr1cj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="big0zwj_w"/><path class="wm-a yrllf1bki"/><path class="pt3g7kddl"/><path class="lulvdr1cj wm-a"/></g>`,
		"fallback": "withicons:shoe-duo",
	});
}

export default Component;
