import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a78ijgbzh.css';
import '../../css/y/yp029wbwj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a78ijgbzh"/><path class="yp029wbwj"/></g>`,
		"fallback": "nodo:whiskey-glass",
	});
}

export default Component;
