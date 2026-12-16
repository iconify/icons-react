import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/ja35uebrs.css';
import '../../css/b/bzfdxpbcv.css';
import '../../css/x/xe1y0bbmu.css';
import '../../css/a/aso45rq7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="ja35uebrs wm-deco"/><path class="bzfdxpbcv wm-k"/><path class="wm-a xe1y0bbmu"/><path class="aso45rq7c wm-k"/></g>`,
		"fallback": "withicons:spy-blueprint",
	});
}

export default Component;
