import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/f/fd5_dnbey.css';
import '../../css/j/jjadg4b5m.css';
import '../../css/o/oz0bnwbnj.css';
import '../../css/m/mttuvub7i.css';
import '../../css/u/uneie44kk.css';
import '../../css/q/q9fsdgx4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="fd5_dnbey wm-shadow"/><path class="jjadg4b5m"/><path class="oz0bnwbnj"/><path class="mttuvub7i"/><path class="uneie44kk wm-shine"/><path class="q9fsdgx4f wm-deco"/></g>`,
		"fallback": "withicons-sticker:file-key",
	});
}

export default Component;
