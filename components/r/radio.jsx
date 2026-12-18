import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o2edam14p.css';
import '../../css/w/w2i4mmj3v.css';
import '../../css/l/luspx2bnf.css';
import '../../css/i/ir7e1gbat.css';
import '../../css/u/u5hu7yfka.css';
import '../../css/c/c6hrgubid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o2edam14p"/><path class="w2i4mmj3v"/><path class="luspx2bnf"/><path class="ir7e1gbat"/><path class="u5hu7yfka"/><path class="c6hrgubid"/></g>`,
		"fallback": "biskit:radio",
	});
}

export default Component;
