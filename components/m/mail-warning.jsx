import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/fcssdsb4a.css';
import '../../css/g/gp71xpb4y.css';
import '../../css/l/l9bo7vfpj.css';
import '../../css/x/xa8xei8qa.css';
import '../../css/x/xlplyvgfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="fcssdsb4a"/><path class="gp71xpb4y"/><path class="l9bo7vfpj"/><path class="xa8xei8qa"/><path class="xlplyvgfr"/></g>`,
		"fallback": "matita:mail-warning",
	});
}

export default Component;
