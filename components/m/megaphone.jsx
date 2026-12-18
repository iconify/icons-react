import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kl5k8u45k.css';
import '../../css/p/pr46ivekk.css';
import '../../css/r/ra8ho12vl.css';
import '../../css/u/uh2lowiiz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kl5k8u45k"/><path class="pr46ivekk"/><path class="ra8ho12vl"/><path class="uh2lowiiz"/></g>`,
		"fallback": "biskit:megaphone",
	});
}

export default Component;
