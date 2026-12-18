import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jplau3bji.css';
import '../../css/g/gpd69u29d.css';
import '../../css/l/l0_l3zgig.css';
import '../../css/q/qf9gt9bmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jplau3bji"/><path clip-rule="evenodd" class="gpd69u29d"/><path class="l0_l3zgig"/><path class="qf9gt9bmr"/>`,
		"fallback": "pikaicons:lock-open-duo-stroke",
	});
}

export default Component;
