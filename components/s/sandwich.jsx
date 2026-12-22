import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wq70ufbzl.css';
import '../../css/t/tntgf4b7a.css';
import '../../css/y/yuw49ubrd.css';
import '../../css/c/chd3xfbwg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wq70ufbzl"/><path class="tntgf4b7a"/><path class="yuw49ubrd"/><path class="chd3xfbwg"/></g>`,
		"fallback": "matita:sandwich",
	});
}

export default Component;
