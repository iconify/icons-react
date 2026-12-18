import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qs-wvlbou.css';
import '../../css/b/bx9bdebjz.css';
import '../../css/b/ba0raib7a.css';
import '../../css/x/xhxd1kq2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qs-wvlbou"/><path class="bx9bdebjz"/><path class="ba0raib7a"/><path class="xhxd1kq2z"/></g>`,
		"fallback": "biskit:user-remove",
	});
}

export default Component;
