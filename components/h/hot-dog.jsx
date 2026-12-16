import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/ttt3w517n.css';
import '../../css/u/u9epy0bex.css';
import '../../css/e/exyccwbki.css';
import '../../css/b/bgl1x1exh.css';
import '../../css/v/vjr8b9jwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ttt3w517n"/><path class="u9epy0bex wm-shine"/><path class="exyccwbki wm-k"/><path class="bgl1x1exh wm-a"/><path class="vjr8b9jwh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:hot-dog",
	});
}

export default Component;
