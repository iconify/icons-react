import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/x/x_7corstf.css';
import '../../css/t/t1cyzt_1v.css';
import '../../css/w/w30ggbbew.css';
import '../../css/v/vpyrdrbpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="x_7corstf"/><path class="t1cyzt_1v"/></g><path class="w30ggbbew"/><path class="vpyrdrbpb"/>`,
		"fallback": "pikaicons:paint-brush-contrast",
	});
}

export default Component;
