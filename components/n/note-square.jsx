import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pglv0okqw.css';
import '../../css/f/f5ugf2bpo.css';
import '../../css/h/hxlpexamk.css';
import '../../css/p/pjcc1nnez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pglv0okqw"/><path class="f5ugf2bpo"/><path class="hxlpexamk"/><path class="pjcc1nnez"/></g>`,
		"fallback": "fmicon:note-square",
	});
}

export default Component;
