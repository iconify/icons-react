import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n30k0z4xd.css';
import '../../css/j/j1vs8bc9d.css';
import '../../css/q/qb5zndblc.css';
import '../../css/y/yatjxgr6k.css';
import '../../css/f/fpjmjab2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n30k0z4xd"/><path class="j1vs8bc9d"/><path class="qb5zndblc"/><path class="yatjxgr6k"/><path class="fpjmjab2j"/></g>`,
		"fallback": "biskit:folder-connection",
	});
}

export default Component;
