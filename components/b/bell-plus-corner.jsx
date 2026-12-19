import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bie_onbsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bie_onbsr"/>`,
		"fallback": "qingicon:bell-plus-corner",
	});
}

export default Component;
