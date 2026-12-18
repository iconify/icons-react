import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dsl4n0b1p.css';
import '../../css/n/nkdbncgzp.css';
import '../../css/g/gx871ybbt.css';
import '../../css/j/j67wuzuxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dsl4n0b1p"/><path class="nkdbncgzp"/><circle class="gx871ybbt"/><circle class="j67wuzuxx"/></g>`,
		"fallback": "nodo:bacteria",
	});
}

export default Component;
