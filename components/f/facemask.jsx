import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fl4drorhj.css';
import '../../css/s/sc9p-0bbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fl4drorhj"/><path class="sc9p-0bbb"/></g>`,
		"fallback": "biskit:facemask",
	});
}

export default Component;
