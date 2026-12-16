import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hzp9bvryf.css';
import '../../css/m/mly-tpbih.css';
import '../../css/v/v48mbzbgd.css';
import '../../css/o/o8bxjhbvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="hzp9bvryf"/><path class="mly-tpbih wm-k"/><path class="v48mbzbgd wm-a"/><path class="o8bxjhbvh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:radio-tower",
	});
}

export default Component;
