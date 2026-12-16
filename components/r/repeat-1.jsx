import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/v/vk_r5n6dy.css';
import '../../css/z/zhtet0bmw.css';
import '../../css/m/m0a0urbfs.css';
import '../../css/d/dzy1jh2jq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="vk_r5n6dy wm-k"/><path class="wm-a zhtet0bmw"/><path class="m0a0urbfs wm-s"/><path class="dzy1jh2jq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:repeat-1",
	});
}

export default Component;
