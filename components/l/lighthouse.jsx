import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xrg-mdb2e.css';
import '../../css/v/vlo0dbbxh.css';
import '../../css/n/ntel9s5gu.css';
import '../../css/p/p2vqa2bmn.css';
import '../../css/w/wlkuu2tay.css';
import '../../css/z/zlse5vbkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="xrg-mdb2e"/><path class="vlo0dbbxh wm-shine"/><path class="ntel9s5gu wm-k"/><path class="p2vqa2bmn wm-a"/><path class="wlkuu2tay wm-s"/><path class="wm-deco zlse5vbkk"/></g>`,
		"fallback": "withicons-kawaii:lighthouse",
	});
}

export default Component;
