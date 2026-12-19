import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ya6a7tdys.css';
import '../../css/s/s-azzvb7v.css';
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
		"content": `<g class="hntgybcog"><path class="ya6a7tdys"/><path class="s-azzvb7v"/><path class="f5ugf2bpo"/><path class="hxlpexamk"/><path class="pjcc1nnez"/></g>`,
		"fallback": "fmicon:note-square-broken",
	});
}

export default Component;
