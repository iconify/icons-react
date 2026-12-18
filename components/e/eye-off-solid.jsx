import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rr_s9zbpz.css';
import '../../css/d/d1w_m5bmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="rr_s9zbpz"/><path class="d1w_m5bmr"/>`,
		"fallback": "pikaicons:eye-off-solid",
	});
}

export default Component;
