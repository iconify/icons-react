import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zutqksbqk.css';
import '../../css/v/vv0u9-ufy.css';
import '../../css/y/y2bytkbkc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="zutqksbqk"/><rect class="vv0u9-ufy"/><path class="y2bytkbkc"/></g>`,
		"fallback": "nodo:cpu",
	});
}

export default Component;
