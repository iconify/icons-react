import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/t/tz4guqbiv.css';
import '../../css/i/ituhkbzut.css';
import '../../css/v/v-5qkebeu.css';
import '../../css/r/rbd42ybav.css';
import '../../css/j/jdvkjybfw.css';
import '../../css/t/tpioiquch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="tz4guqbiv wm-shadow"/><path class="ituhkbzut"/><path class="v-5qkebeu"/><path class="rbd42ybav"/><path class="jdvkjybfw"/><path class="tpioiquch wm-s"/></g>`,
		"fallback": "withicons-retro:toggle-right",
	});
}

export default Component;
