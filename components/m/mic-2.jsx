import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wtlcxtb5p.css';
import '../../css/g/gv9oxub8l.css';
import '../../css/j/j2su9pvhy.css';
import '../../css/r/rn9at4brp.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wtlcxtb5p"/><path class="gv9oxub8l wm-shine"/><path class="j2su9pvhy wm-k"/><path class="rn9at4brp wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:mic-2",
	});
}

export default Component;
