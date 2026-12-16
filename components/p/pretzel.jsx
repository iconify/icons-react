import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kg_53vbbu.css';
import '../../css/h/hmr27abjp.css';
import '../../css/y/ye5-3mbtw.css';
import '../../css/l/l02o0kb1s.css';
import '../../css/j/j5eyi845q.css';
import '../../css/j/jxbhryy2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kg_53vbbu wm-k"/><path class="hmr27abjp wm-k"/><path class="wm-k ye5-3mbtw"/><path class="l02o0kb1s wm-k"/><path class="j5eyi845q wm-shine"/><path class="jxbhryy2y wm-k"/></g>`,
		"fallback": "withicons-anime:pretzel",
	});
}

export default Component;
