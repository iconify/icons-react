import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/z/zl7r3bbpn.css';
import '../../css/a/a4xbf6blg.css';
import '../../css/f/fiknhccgj.css';
import '../../css/n/n724vmbrw.css';
import '../../css/v/vqlz180jo.css';
import '../../css/m/mzgwfobzq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="wm-shadow zl7r3bbpn"/><path class="a4xbf6blg"/><path class="fiknhccgj"/><path class="n724vmbrw"/><path class="vqlz180jo wm-shine"/><path class="mzgwfobzq wm-deco"/></g>`,
		"fallback": "withicons-sticker:postcard",
	});
}

export default Component;
