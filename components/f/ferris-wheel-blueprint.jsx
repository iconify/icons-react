import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/q/qi5691bsu.css';
import '../../css/l/l3hji8aew.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/z/zx18jpqzu.css';
import '../../css/i/ifeu10b9y.css';
import '../../css/d/d3kz5fo7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="qi5691bsu wm-deco"/><path class="l3hji8aew wm-deco"/><path class="rbzq4bjzv wm-deco"/><path class="wm-k zx18jpqzu"/><path class="ifeu10b9y wm-a"/><path class="d3kz5fo7d wm-k"/></g>`,
		"fallback": "withicons:ferris-wheel-blueprint",
	});
}

export default Component;
