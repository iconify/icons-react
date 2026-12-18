import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j6rhkgbsi.css';
import '../../css/j/jj9w_s55v.css';
import '../../css/y/yi8mv6xcz.css';
import '../../css/s/sqbhk3-gb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="j6rhkgbsi"/><path class="jj9w_s55v"/><circle class="yi8mv6xcz"/><circle class="sqbhk3-gb"/></g>`,
		"fallback": "nodo:mahjong-tile",
	});
}

export default Component;
