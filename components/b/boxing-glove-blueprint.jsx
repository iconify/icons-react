import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/z/zyx_yod3l.css';
import '../../css/c/c8ufk8bwh.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/i/ixr6mvb1w.css';
import '../../css/a/abs7q3r7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco zyx_yod3l"/><path class="c8ufk8bwh wm-deco"/><path class="rbzq4bjzv wm-deco"/><path class="ixr6mvb1w wm-k"/><path class="abs7q3r7t wm-a"/></g>`,
		"fallback": "withicons:boxing-glove-blueprint",
	});
}

export default Component;
