import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mp_87h2wd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mp_87h2wd"/>`,
		"fallback": "qingicon:hand-click-tap",
	});
}

export default Component;
