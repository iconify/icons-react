import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z5gjb4k9v.css';
import '../../css/l/lkp60sbqf.css';
import '../../css/f/fx-w9hbyy.css';
import '../../css/c/ctr2d0bhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z5gjb4k9v"/><path class="lkp60sbqf"/><path class="fx-w9hbyy"/><path class="ctr2d0bhj"/></g>`,
		"fallback": "fmicon:home-wifi-outline",
	});
}

export default Component;
