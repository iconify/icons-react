import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/h/hdmp3mbqh.css';
import '../../css/g/gcyh6i4bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ciskmib3d"/><path class="hdmp3mbqh"/><path class="gcyh6i4bu"/></g>`,
		"fallback": "biskit:tennis-ball",
	});
}

export default Component;
