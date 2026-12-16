import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u0ydl9buk.css';
import '../../css/n/nqs4mkwdh.css';
import '../../css/k/knb4x5zvt.css';
import '../../css/y/yt3vsfbpu.css';
import '../../css/f/f0gjkw2gt.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="u0ydl9buk"/><path class="nqs4mkwdh wm-shine"/><path class="knb4x5zvt wm-k"/><path class="wm-a yt3vsfbpu"/><path class="f0gjkw2gt wm-s"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:spider",
	});
}

export default Component;
