import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xy1wvzwyo.css';
import '../../css/t/t0fx8bxig.css';
import '../../css/z/zs7rdxtfs.css';
import '../../css/j/j52e87bbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xy1wvzwyo"/><path class="t0fx8bxig"/><rect class="zs7rdxtfs"/><circle class="j52e87bbs"/></g>`,
		"fallback": "nodo:blender",
	});
}

export default Component;
