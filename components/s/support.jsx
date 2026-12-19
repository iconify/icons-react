import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skx4flz2k.css';
import '../../css/f/ftixgmbba.css';
import '../../css/p/p4ax_9bjn.css';
import '../../css/u/ug-46tbyi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="skx4flz2k"/><rect class="ftixgmbba"/><rect class="p4ax_9bjn"/><circle class="ug-46tbyi"/></g>`,
		"fallback": "siunta:support",
	});
}

export default Component;
