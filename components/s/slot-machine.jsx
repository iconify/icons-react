import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tg5zftdoh.css';
import '../../css/n/ne1vyxsdk.css';
import '../../css/z/z20olk76q.css';
import '../../css/b/bj-i32cfk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tg5zftdoh"/><path class="ne1vyxsdk"/><line x1="2.75" x2="17.25" y1="16.5" y2="16.5"/><line x1="2.75" x2="17.25" y1="8" y2="8"/><path class="z20olk76q"/><circle class="bj-i32cfk"/></g>`,
		"fallback": "nodo:slot-machine",
	});
}

export default Component;
