import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/f/f8f_xbc6l.css';
import '../../css/a/a0b_uokvj.css';
import '../../css/k/ks54bqq3w.css';
import '../../css/t/tnvshusni.css';
import '../../css/o/o8v3_x9rq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="f8f_xbc6l"/><path class="a0b_uokvj"/><path class="ks54bqq3w"/><path class="tnvshusni"/><path class="o8v3_x9rq"/></g>`,
		"fallback": "biskit:wifi-off",
	});
}

export default Component;
