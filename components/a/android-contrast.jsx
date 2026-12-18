import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sa58qnbfx.css';
import '../../css/m/mlb_91b8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sa58qnbfx"/><path class="mlb_91b8q"/>`,
		"fallback": "pikaicons:android-contrast",
	});
}

export default Component;
