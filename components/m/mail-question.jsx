import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bkgoauhph.css';
import '../../css/b/b_4_liwkh.css';
import '../../css/g/g3-canbxw.css';
import '../../css/v/v-djfkbbl.css';
import '../../css/y/ymwfhubaz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="bkgoauhph"/><path class="b_4_liwkh"/><path class="g3-canbxw"/><path class="v-djfkbbl"/><path class="ymwfhubaz"/></g>`,
		"fallback": "matita:mail-question",
	});
}

export default Component;
