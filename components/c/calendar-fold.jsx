import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/alq__slfg.css';
import '../../css/z/zakeu2vym.css';
import '../../css/m/m5hjht4jt.css';
import '../../css/a/asphwnisg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="alq__slfg wm-k"/><path class="wm-k zakeu2vym"/><path class="m5hjht4jt wm-k"/><path class="asphwnisg wm-a"/>`,
		"fallback": "withicons-bauhaus:calendar-fold",
	});
}

export default Component;
