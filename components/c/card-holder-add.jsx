import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/twby8mlgl.css';
import '../../css/h/hgi9a9biu.css';
import '../../css/h/hex-qkmfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="twby8mlgl"/><path class="hgi9a9biu"/><path class="hex-qkmfl"/></g>`,
		"fallback": "biskit:card-holder-add",
	});
}

export default Component;
