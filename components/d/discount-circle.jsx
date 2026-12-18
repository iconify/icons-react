import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/m/ms24x8bju.css';
import '../../css/h/heo64ib6p.css';
import '../../css/j/j18sybczn.css';
import '../../css/u/uwwj1mbot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="ms24x8bju"/><path class="heo64ib6p"/><path class="j18sybczn"/><path class="uwwj1mbot"/></g>`,
		"fallback": "biskit:discount-circle",
	});
}

export default Component;
