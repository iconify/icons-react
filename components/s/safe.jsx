import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rtm4w-_gm.css';
import '../../css/j/j61h9objx.css';
import '../../css/n/n5m-obcdr.css';
import '../../css/d/df92lvfkv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rtm4w-_gm"/><path class="j61h9objx"/><path class="n5m-obcdr"/><path class="df92lvfkv"/></g>`,
		"fallback": "kubai-line:safe",
	});
}

export default Component;
