import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrszapybp.css';
import '../../css/f/f82ncbwbd.css';
import '../../css/o/oh3bfxbot.css';
import '../../css/o/ogb1xubbd.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wrszapybp"/><path class="f82ncbwbd"/><path class="oh3bfxbot"/><path class="ogb1xubbd"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:arrange-circle-2",
	});
}

export default Component;
