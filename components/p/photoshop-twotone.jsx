import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxyheqb6v.css';
import '../../css/v/vyhjf7bjg.css';
import '../../css/l/l91rijohg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pxyheqb6v"/><path class="vyhjf7bjg"/><path class="l91rijohg"/></g>`,
		"fallback": "fmicon:photoshop-twotone",
	});
}

export default Component;
