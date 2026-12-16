import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jtkq8jb8r.css';
import '../../css/s/sucshhmed.css';
import '../../css/j/ji_0dzblv.css';
import '../../css/e/ea_atmfyb.css';
import '../../css/i/iqqcnsxtq.css';
import '../../css/y/yuobg4bux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="jtkq8jb8r"/><path class="sucshhmed wm-shine"/><path class="ji_0dzblv wm-k"/><path class="ea_atmfyb wm-a"/><path class="iqqcnsxtq wm-s"/><path class="wm-deco yuobg4bux"/></g>`,
		"fallback": "withicons-kawaii:sunrise",
	});
}

export default Component;
