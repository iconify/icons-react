import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/e5rk9c65y.css';
import '../../css/s/s45x-eokh.css';
import '../../css/t/t218te2ox.css';
import '../../css/x/xqkym5imc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="e5rk9c65y wm-deco"/><path class="s45x-eokh wm-deco"/><path class="t218te2ox wm-deco"/><path class="xqkym5imc"/></g>`,
		"fallback": "withicons:peach-blueprint",
	});
}

export default Component;
