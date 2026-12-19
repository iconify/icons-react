import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qhk1cm07n.css';
import '../../css/c/c9pm81yqt.css';
import '../../css/i/iqyg39xur.css';
import '../../css/z/zoguyys-g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qhk1cm07n"/><rect class="c9pm81yqt"/><rect class="iqyg39xur"/><rect class="zoguyys-g"/></g>`,
		"fallback": "siunta:pallet",
	});
}

export default Component;
