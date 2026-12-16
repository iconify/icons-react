import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fc2o_zzun.css';
import '../../css/j/jfyv8ccod.css';
import '../../css/w/we1o4actj.css';
import '../../css/l/lg-8n1num.css';
import '../../css/b/bk20mrkfk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="fc2o_zzun"/><path class="jfyv8ccod"/><path class="we1o4actj wm-shine"/><path class="lg-8n1num wm-k"/><path class="bk20mrkfk wm-a"/></g>`,
		"fallback": "withicons-kawaii:square-play",
	});
}

export default Component;
