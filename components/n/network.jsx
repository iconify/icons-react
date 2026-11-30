import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/a/a_irjjbrs.css';
import '../../css/z/za44--bui.css';
import '../../css/m/mns41obhm.css';
import '../../css/k/kyflqpz5d.css';
import '../../css/w/wlulq4beh.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGTQIZLcRJ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="a_irjjbrs"/></mask><mask id="SVGEUVvedyu" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="za44--bui"/></mask></defs><g mask="url(#SVGEUVvedyu)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGTQIZLcRJ)"><path class="mns41obhm"/></g></g><g mask="url(#SVGEUVvedyu)" transform="translate(-.664 -.664)scale(1.083)"><path class="kyflqpz5d"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="wlulq4beh"/></g>`,
		"fallback": "kubai-duotone:network",
	});
}

export default Component;
