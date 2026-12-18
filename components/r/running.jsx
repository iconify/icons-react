import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vetmskbzl.css';
import '../../css/y/y8xh3pbrq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="vetmskbzl"/><path class="y8xh3pbrq"/></g>`,
		"fallback": "nodo:running",
	});
}

export default Component;
