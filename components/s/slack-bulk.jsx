import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bvbklyb4l.css';
import '../../css/o/ofuzyhbrw.css';
import '../../css/p/pl7s29beu.css';
import '../../css/v/vk9dr2lve.css';
import '../../css/f/fnc1jbcaz.css';
import '../../css/f/f0-d5zboa.css';
import '../../css/y/ykhy77mxf.css';
import '../../css/w/wc3wkcbor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bvbklyb4l"/><path class="ofuzyhbrw"/><path class="pl7s29beu"/><path class="vk9dr2lve"/><path class="fnc1jbcaz"/><path class="f0-d5zboa"/><path class="ykhy77mxf"/><path class="wc3wkcbor"/></g>`,
		"fallback": "fmicon:slack-bulk",
	});
}

export default Component;
