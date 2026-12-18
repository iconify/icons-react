import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/e/ezxkpc9kw.css';
import '../../css/j/j2kirwoin.css';
import '../../css/n/n_tos2bij.css';
import '../../css/a/aemwhzbwr.css';
import '../../css/n/nnay3jypp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="ezxkpc9kw"/><path class="j2kirwoin"/><path class="n_tos2bij"/><path class="aemwhzbwr"/><path class="nnay3jypp"/></g>`,
		"fallback": "biskit:cloud-remove",
	});
}

export default Component;
