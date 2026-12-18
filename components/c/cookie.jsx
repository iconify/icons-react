import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/u/ua3ozl9ed.css';
import '../../css/w/wik5-wbax.css';
import '../../css/o/o9c7rl63l.css';
import '../../css/a/a5h8y9ymp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="ua3ozl9ed"/><path class="wik5-wbax"/><path class="o9c7rl63l"/><path class="a5h8y9ymp"/></g>`,
		"fallback": "biskit:cookie",
	});
}

export default Component;
