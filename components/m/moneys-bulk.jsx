import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lhroqbh6x.css';
import '../../css/b/bi162cbwy.css';
import '../../css/f/flcylnlrt.css';
import '../../css/b/b8_dvd1ch.css';
import '../../css/h/h_0ylzoos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lhroqbh6x"/><path class="bi162cbwy"/><path class="flcylnlrt"/><path class="b8_dvd1ch"/><path class="h_0ylzoos"/></g>`,
		"fallback": "fmicon:moneys-bulk",
	});
}

export default Component;
