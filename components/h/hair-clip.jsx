import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tbfg-_bql.css';
import '../../css/y/yyspzgn0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tbfg-_bql"/><path class="yyspzgn0i"/></g>`,
		"fallback": "nodo:hair-clip",
	});
}

export default Component;
