import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b0aec2biu.css';
import '../../css/v/vxbd72-3l.css';
import '../../css/t/t5vnn-btz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="b0aec2biu"/><path class="vxbd72-3l"/><path class="t5vnn-btz"/></g>`,
		"fallback": "kubai-line:key-round",
	});
}

export default Component;
