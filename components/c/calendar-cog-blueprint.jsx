import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/u-r6mitug.css';
import '../../css/u/u1tpp7tbo.css';
import '../../css/r/ryy03xvcm.css';
import '../../css/i/is9u7wnen.css';
import '../../css/i/i5_yzrbcd.css';
import '../../css/h/hoznpptjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="u-r6mitug wm-deco"/><path class="u1tpp7tbo wm-deco"/><path class="ryy03xvcm wm-deco"/><path class="is9u7wnen wm-k"/><path class="i5_yzrbcd wm-a"/><path class="hoznpptjw wm-k"/></g>`,
		"fallback": "withicons:calendar-cog-blueprint",
	});
}

export default Component;
