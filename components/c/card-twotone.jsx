import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/f/ftdpxhblv.css';
import '../../css/r/ru3wp8bus.css';
import '../../css/j/jjetnc2av.css';
import '../../css/u/uubu8jdxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="fj-6xh4wb"><path class="ftdpxhblv"/><path class="ru3wp8bus"/><path class="jjetnc2av"/></g><path class="uubu8jdxw"/></g>`,
		"fallback": "fmicon:card-twotone",
	});
}

export default Component;
