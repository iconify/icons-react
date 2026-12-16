import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/v/vw6vqtb4g.css';
import '../../css/l/l6dwut3ix.css';
import '../../css/z/zhjp9m4fu.css';
import '../../css/o/otllgsdnp.css';
import '../../css/f/frqskcwbm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="vw6vqtb4g"/><path class="l6dwut3ix wm-shine"/><path class="wm-k zhjp9m4fu"/><path class="otllgsdnp wm-a"/><path class="frqskcwbm wm-deco"/></g>`,
		"fallback": "withicons-kawaii:trumpet",
	});
}

export default Component;
